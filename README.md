# Naveen Portfolio — Next.js MVC

A hacker-themed portfolio site built with **Next.js + TypeScript** in a clean **MVC architecture**.

---

## 🗂 Project Structure

```
naveen-portfolio/
├── controllers/
│   └── usePortfolioController.ts   ← All state, side effects, business logic
│
├── models/
│   └── PortfolioState.ts           ← TypeScript interfaces & data shapes
│
├── views/
│   ├── components/
│   │   ├── Sidebar.tsx             ← Nav sidebar
│   │   ├── Topbar.tsx              ← Sticky top bar
│   │   ├── Terminal.tsx            ← Floating CLI panel
│   │   └── ToastContainer.tsx      ← Toast notification stack
│   └── sections/
│       ├── HeroSection.tsx
│       ├── AboutSection.tsx
│       ├── SkillsSection.tsx
│       ├── ProjectsSection.tsx
│       ├── ExperienceSection.tsx
│       ├── ContactSection.tsx
│       └── FooterSection.tsx
│
├── lib/
│   ├── firebase.ts                 ← Firebase singleton (auth + firestore)
│   └── themes.ts                   ← Theme definitions (orange / matrix / neon)
│
├── pages/
│   ├── _app.tsx                    ← Next.js app wrapper
│   ├── _document.tsx               ← HTML document + fonts
│   ├── index.tsx                   ← Root page — wires MVC together
│   └── api/
│       └── gemini.ts               ← Secure server-side Gemini AI proxy
│
├── styles/
│   └── globals.css                 ← All CSS variables, layout, components
│
├── .env.example                    ← Environment variable template
└── README.md
```

---

## ⚡ Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add:

| Variable | Where to get it |
|----------|-----------------|
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) — click "Get API key" |
| `NEXT_PUBLIC_FIREBASE_*` | Already prefilled with your project credentials |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | The `sudo login` password (default: `sudo`) |

### 3. Run locally

```bash
npm run dev
```

Visit **http://localhost:3000** 🎉

---

## 🚀 Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Add your environment variables in the Vercel dashboard under **Settings → Environment Variables**.

---

## 🔑 Terminal Commands

| Command | Description |
|---------|-------------|
| `help` | Show all commands |
| `ls` | List sections |
| `cd <section>` | Navigate to section |
| `whoami` | About Naveen |
| `ask <query>` | AI assistant (uses Gemini) |
| `hack` | Number-guessing mini game |
| `neofetch` | System info |
| `theme <name>` | Change theme: orange / matrix / neon |
| `sudo login sudo` | Unlock admin mode |
| `set status available` | *(admin)* Update availability globally |
| `set global-theme neon` | *(admin)* Force theme for all visitors |

---

## 🛠 Tech Stack

- **Framework**: Next.js 14 (Pages Router)
- **Language**: TypeScript
- **Database**: Firebase Firestore (realtime sync)
- **Auth**: Firebase Anonymous Auth
- **AI**: Google Gemini 1.5 Flash (via secure API proxy)
- **Fonts**: JetBrains Mono
- **Deployment**: Vercel
