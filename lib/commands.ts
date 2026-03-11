// lib/commands.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ✏️  TERMINAL COMMAND REGISTRY
//
//    To add a new command:
//      1. Add entry to COMMAND_DEFS below (name + help text)
//      2. Add a `case 'yourcommand':` in the processCommand
//         switch block in usePortfolioController.ts
//
//    The help command auto-reads from COMMAND_DEFS — no need
//    to manually update the help output.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface CommandDef {
  /** Short description shown in help */
  help: string;
  /** If true, only shown when admin mode is active */
  adminOnly?: boolean;
}

// ── Public commands ────────────────────────────────────────
export const COMMAND_DEFS: Record<string, CommandDef> = {
  help:     { help: 'show this help message' },
  ls:       { help: 'list all sections' },
  cd:       { help: 'cd <section>   — navigate to section' },
  whoami:   { help: 'about naveen' },
  skills:   { help: 'print core tech stack' },
  hack:     { help: '👾 play a hacking mini-game' },
  neofetch: { help: 'display system info' },
  coffee:   { help: 'brew some virtual coffee' },
  date:     { help: 'display current date & time' },
  echo:     { help: 'echo <text>    — print text' },
  theme:    { help: 'theme <name>   — change theme' },
  themes:   { help: 'list all available themes' },
  clear:    { help: 'clear the terminal' },
  sudo:     { help: 'sudo login <pass>   — admin access' },

  // ── Admin-only commands (shown only after sudo login) ────
  'set':    { help: 'set status|global-theme <val>', adminOnly: true },
};

// ── Helpers ───────────────────────────────────────────────

/** Returns help lines for the help command, auto-built from COMMAND_DEFS */
export function buildHelpLines(isAdmin: boolean): string[] {
  const lines: string[] = ['available commands:'];
  const maxLen = Math.max(...Object.keys(COMMAND_DEFS).map((k) => k.length));

  const publicCmds  = Object.entries(COMMAND_DEFS).filter(([, d]) => !d.adminOnly);
  const adminCmds   = Object.entries(COMMAND_DEFS).filter(([, d]) =>  d.adminOnly);

  for (const [name, def] of publicCmds) {
    lines.push(`  ${name.padEnd(maxLen + 2)}${def.help}`);
  }

  if (isAdmin && adminCmds.length) {
    lines.push('');
    lines.push('  ── ADMIN ──');
    for (const [name, def] of adminCmds) {
      lines.push(`  ${name.padEnd(maxLen + 2)}${def.help}`);
    }
  }

  return lines;
}
