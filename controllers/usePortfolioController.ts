// controllers/usePortfolioController.ts
// CONTROLLER LAYER: All app-level state management, side effects, and business logic

import { useState, useEffect, useRef, useCallback } from 'react';
import { signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import { doc, setDoc, onSnapshot, increment } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { THEMES, ThemeName, THEME_NAMES, THEME_COUNT } from '@/lib/themes';
import { buildHelpLines } from '@/lib/commands';
import { PROFILE } from '@/data/profile';
import { SKILLS } from '@/data/skills';
import {
  SectionId, Toast, CliLine, GithubRepo, HackGameState, AvailabilityStatus,
} from '@/models/PortfolioState';

// ✏️  Change admin password here
const SECRET_PASSWORD = process.env.TERMINAL_PASSWORD;
const FIRESTORE_PATH  = { collection: 'portfolio_settings', doc: 'global_state' };

export function usePortfolioController() {

  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [theme,         setTheme        ] = useState<ThemeName>('orange');
  const [status,        setStatus       ] = useState<AvailabilityStatus>('available');
  const [isAdmin,       setIsAdmin      ] = useState(false);
  const [repos,         setRepos        ] = useState<GithubRepo[]>([]);
  const [visitorCount,  setVisitorCount ] = useState(0);
  const [user,          setUser         ] = useState<User | null>(null);
  const [toasts,        setToasts       ] = useState<Toast[]>([]);

  const [cliOpen,    setCliOpen   ] = useState(false);
  const [cliHistory, setCliHistory] = useState<string[]>([]);
  const [cliOutput,  setCliOutput ] = useState<CliLine[]>([
    { text: `Welcome to ${PROFILE.handle}'s portfolio terminal.`, type: 'orange' },
    { text: "Type 'help' to see available commands.", type: '' },
    { text: '', type: '' },
  ]);
  const [cliInput,   setCliInput  ] = useState('');
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [gameState,  setGameState ] = useState<HackGameState>({ target: 0, attempts: 0 });

  const [contactName,    setContactName   ] = useState('');
  const [contactEmail,   setContactEmail  ] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const cliOutputRef = useRef<HTMLDivElement>(null);
  const cliInputRef  = useRef<HTMLInputElement>(null);

  // ── Firebase auth ─────────────────────────────────────────
  useEffect(() => {
    const init = async () => {
      try { await signInAnonymously(auth); }
      catch (err) { console.error('Anonymous auth failed:', err); }
    };
    init();
    return onAuthStateChanged(auth, setUser);
  }, []);

  useEffect(() => {
    if (!user) return;
    const docRef = doc(db, FIRESTORE_PATH.collection, FIRESTORE_PATH.doc);
    const hasVisited = localStorage.getItem('portfolio_has_visited');
    if (!hasVisited) {
      setDoc(docRef, { visitorCount: increment(1) }, { merge: true })
        .then(() => localStorage.setItem('portfolio_has_visited', 'true'))
        .catch(console.error);
    } else if (!sessionStorage.getItem('portfolio_session_active')) {
      const randomTheme = THEME_NAMES[Math.floor(Math.random() * THEME_NAMES.length)];
      setTheme(randomTheme);
      sessionStorage.setItem('portfolio_session_active', 'true');
    }
    const unsub = onSnapshot(docRef, (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      if (data.status)                     setStatus(data.status);
      if (data.visitorCount !== undefined) setVisitorCount(data.visitorCount);
      if (data.globalTheme &&
        !localStorage.getItem('portfolio_user_theme_override') &&
        !sessionStorage.getItem('portfolio_session_active'))
        setTheme(data.globalTheme);
    });
    return () => unsub();
  }, [user]);

  // ── Theme ─────────────────────────────────────────────────
  useEffect(() => {
    const vars = THEMES[theme] ?? THEMES.orange;
    const root = document.documentElement;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // ── GitHub repos ──────────────────────────────────────────
  useEffect(() => {
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=4`)
      .then((r) => { if (!r.ok) throw new Error(`GitHub API ${r.status}`); return r.json(); })
      .then((data: unknown) => { if (Array.isArray(data)) setRepos(data); })
      .catch((err) => console.error('GitHub fetch failed:', (err as Error).message));
  }, []);

  // ── Section observer ──────────────────────────────────────
  useEffect(() => {
    const ids: SectionId[] = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id as SectionId); }),
      { threshold: 0.4 }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  // ── DevTools protection ───────────────────────────────────
  useEffect(() => {
    const onCtx = (e: MouseEvent)    => e.preventDefault();
    const onKey = (e: KeyboardEvent) => {
      if (e.keyCode === 123 || (e.ctrlKey && e.shiftKey && [73, 67].includes(e.keyCode)))
        e.preventDefault();
    };
    document.addEventListener('contextmenu', onCtx);
    document.addEventListener('keydown',     onKey);
    return () => { document.removeEventListener('contextmenu', onCtx); document.removeEventListener('keydown', onKey); };
  }, []);

  // ── Toast helpers ─────────────────────────────────────────
  const addToast = useCallback((title: string, body: string, duration = 8000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, body }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Feature tip toasts ────────────────────────────────────
  // ✏️  Edit title/body strings. Add more by copying a block.
  useEffect(() => {
    const t1 = setTimeout(() => addToast('⌨  Interactive Terminal', "Click the terminal button below. Type 'help' to see all commands.", 8000), 2500);
    const t2 = setTimeout(() => addToast(`🎨  ${THEME_COUNT} Themes Available`, `Open terminal → type:  theme ${THEME_NAMES.join('  /  theme ')}`, 9000), 16000);
    const t3 = setTimeout(() => addToast('👾  Hidden Mini-Game', "Open terminal → type: hack  — can you breach the firewall?", 9000), 32000);
    const t4 = setTimeout(() => addToast('📬  Open to Work', "Scroll to Contact section — let's build something great.", 8000), 50000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── CLI scroll + focus ────────────────────────────────────
  useEffect(() => {
    if (cliOutputRef.current) cliOutputRef.current.scrollTop = cliOutputRef.current.scrollHeight;
  }, [cliOutput]);

  useEffect(() => {
    if (cliOpen) setTimeout(() => cliInputRef.current?.focus(), 80);
  }, [cliOpen]);

  const handleScrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const printCli = useCallback((text: string, type: CliLine['type'] = '') => {
    setCliOutput((prev) => [...prev, { text, type }]);
  }, []);

  const updateGlobalState = useCallback(async (updates: Record<string, unknown>) => {
    if (!user) { printCli('Error: Not authenticated.', 'err'); return; }
    try {
      await setDoc(doc(db, FIRESTORE_PATH.collection, FIRESTORE_PATH.doc), updates, { merge: true });
      printCli('Database synced globally.', 'orange');
    } catch (e) { printCli(`Sync failed: ${(e as Error).message}`, 'err'); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // ── Command processor ─────────────────────────────────────
  const processCommand = useCallback(async (rawCmd: string) => {
    if (!rawCmd.trim()) return;
    setCliHistory((prev) => [rawCmd, ...prev]);
    setHistoryIdx(-1);
    printCli(`${isAdmin ? 'root' : PROFILE.handle}@portfolio:~ $ ${rawCmd}`, 'inp');

    const parts = rawCmd.trim().split(/\s+/);
    const cmd   = parts[0].toLowerCase();
    const args  = parts.slice(1);

    switch (cmd) {
      case 'help':
        buildHelpLines(isAdmin).forEach((l) => printCli(l, l.startsWith('  ') ? '' : 'orange'));
        break;

      case 'ls':
        printCli('sections/', 'orange');
        ['home', 'about', 'skills', 'projects', 'experience', 'contact'].forEach((s) => printCli(`-> ${s}`, 'section-link'));
        break;

      case 'cd': {
        const target = args[0]?.replace('./', '').toLowerCase();
        const valid  = ['home', 'about', 'skills', 'projects', 'experience', 'contact', 'hero'];
        if (valid.includes(target)) { handleScrollTo(target === 'home' ? 'hero' : target); printCli(`-> navigating to ${target}`, 'orange'); }
        else printCli(`cd: ${target}: section not found`, 'err');
        break;
      }

      case 'whoami':
        printCli(PROFILE.handle, 'orange');
        printCli(`${PROFILE.role} -- ${PROFILE.tagline}`);
        printCli(PROFILE.education);
        printCli(PROFILE.location);
        break;

      case 'skills':
        printCli('tech stack:', 'orange');
        SKILLS.forEach((group) => {
          const all = [...group.icons.map((i) => i.title), ...(group.badges ?? [])].join(', ');
          printCli(`  ${group.heading.padEnd(26)}${all}`, 'cyan');
        });
        break;

      case 'neofetch':
        printCli("       _..._        ", 'orange');
        printCli(`     .'     '.      ${PROFILE.handle}@portfolio`, 'cyan');
        printCli("    /  _   _  \\     ----------------", 'cyan');
        printCli("    | (o)_(o) |     OS: PortfolioOS v2.0", 'white');
        printCli("    \\  .-'-.  /     Kernel: React + Next.js", 'white');
        printCli(`     '. ___ .'      Uptime: ${typeof performance !== 'undefined' ? Math.floor(performance.now() / 60000) : 0} mins`, 'white');
        printCli(`                    Role: ${PROFILE.role}`, 'white');
        printCli(`                    Location: ${PROFILE.location}`, 'white');
        printCli("                    Memory: 8GB Coffee / 16GB Sleep", 'white');
        break;

      case 'coffee':
        ['    ( (', '     ) )', '  ........', '  |      |]', '  \\      /', "   `----'"].forEach((l, i) => printCli(l, i < 2 ? 'orange' : 'cyan'));
        printCli('Enjoy your virtual coffee!', 'gray');
        break;

      case 'date':
        printCli(new Date().toString(), 'white');
        break;

      case 'echo': {
        const txt = args.join(' ').replace(/<[^>]*>/g, '').slice(0, 200);
        printCli(txt || '', 'white');
        break;
      }

      case 'theme':
        if (THEME_NAMES.includes(args[0] as ThemeName)) {
          setTheme(args[0] as ThemeName);
          localStorage.setItem('portfolio_user_theme_override', args[0]);
          printCli(`Local theme changed to ${args[0]}.`, 'orange');
        } else {
          printCli(`theme: invalid. Options: ${THEME_NAMES.join(', ')}`, 'err');
        }
        break;

      case 'themes':
        printCli(`${THEME_COUNT} themes available:`, 'orange');
        THEME_NAMES.forEach((n) => printCli(`  -> ${n}`, 'cyan'));
        printCli('usage: theme <name>', 'gray');
        break;

      case 'hack':
        setActiveGame('hack');
        setGameState({ target: Math.floor(Math.random() * 100) + 1, attempts: 7 });
        printCli('--- HACKING PROTOCOL INITIATED ---', 'green');
        printCli('Target: FIREWALL_MAINFRAME', 'orange');
        printCli('Decrypt the numeric passcode (1-100). You have 7 attempts.', 'cyan');
        break;

      case 'sudo':
  if (args[0] === 'login') {

    const password = args[1];

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      const data = await res.json();

      if (data.success) {
        setIsAdmin(true);
        printCli('Access granted. Welcome, root.', 'orange');
        addToast('Admin Mode', 'Secure commands unlocked.');
      } else {
        printCli('Access denied. Incorrect password.', 'err');
      }

    } catch {
      printCli('Login service unavailable.', 'err');
    }

  } else {
    printCli('sudo: usage: sudo login <password>', 'err');
  }
  break;
      case 'set':
        if (!isAdmin) { printCli('set: Permission denied. Are you root?', 'err'); break; }
        if (args[0] === 'status' && ['available', 'unavailable'].includes(args[1])) {
          await updateGlobalState({ status: args[1] });
          printCli(`Global status -> ${args[1]}`, 'orange');
        } else if (args[0] === 'global-theme' && THEME_NAMES.includes(args[1] as ThemeName)) {
          await updateGlobalState({ globalTheme: args[1] });
          printCli(`Global theme -> ${args[1]}`, 'orange');
        } else {
          printCli(`Usage: set status [available|unavailable] | set global-theme [${THEME_NAMES.join('|')}]`, 'err');
        }
        break;

      case 'clear':
        setCliOutput([]);
        break;

      default:
        printCli(`${cmd}: command not found. Type 'help'.`, 'err');
    }
  }, [isAdmin, printCli, handleScrollTo, updateGlobalState, addToast]);

  // ── Keyboard handler ──────────────────────────────────────
  const handleCliKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const input = cliInput;
      setCliInput('');

      if (activeGame === 'hack') {
        setCliHistory((prev) => [input, ...prev]);
        setHistoryIdx(-1);
        printCli(`${isAdmin ? 'root' : PROFILE.handle}@portfolio:~ $ ${input}`, 'inp');
        if (['exit', 'quit'].includes(input.toLowerCase())) { printCli('Hack aborted.', 'err'); setActiveGame(null); return; }
        const guess = parseInt(input, 10);
        if (isNaN(guess)) { printCli('Invalid. Enter a number (1-100).', 'err'); return; }
        const remaining = gameState.attempts - 1;
        if (guess === gameState.target) {
          printCli('ACCESS GRANTED. Firewall bypassed!', 'green');
          addToast('Hack Successful 👾', 'You breached the mainframe!');
          setActiveGame(null);
        } else if (remaining <= 0) {
          printCli(`ACCESS DENIED. Code was ${gameState.target}.`, 'err');
          setActiveGame(null);
        } else {
          printCli(`[!] ${guess < gameState.target ? 'Too low.' : 'Too high.'} ${remaining} attempts remaining.`, 'orange');
          setGameState((prev) => ({ ...prev, attempts: remaining }));
        }
        return;
      }
      processCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = Math.min(historyIdx + 1, cliHistory.length - 1);
      setHistoryIdx(idx);
      if (cliHistory[idx]) setCliInput(cliHistory[idx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const idx = Math.max(historyIdx - 1, -1);
      setHistoryIdx(idx);
      setCliInput(idx === -1 ? '' : cliHistory[idx]);
    }
  }, [cliInput, activeGame, isAdmin, gameState, historyIdx, cliHistory, printCli, addToast, processCommand]);

  return {
    activeSection, theme, status, isAdmin, repos, visitorCount,
    toasts, cliOpen, cliOutput, cliInput, cliOutputRef, cliInputRef,
    contactName, contactEmail, contactMessage,
    setCliOpen, setCliInput,
    setContactName, setContactEmail, setContactMessage,
    handleScrollTo, handleCliKeyDown, processCommand, removeToast,
  };
}
