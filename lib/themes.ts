// lib/themes.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ✏️  THE ONLY FILE YOU NEED TO EDIT TO ADD A NEW THEME
//
// HOW TO ADD A NEW THEME:
//   1. Add a new entry to the THEMES object below
//   2. That's it. Everything else (terminal command, toast,
//      type system, random picker) updates automatically.
//
// THEME VARIABLES:
//   --bg         page background
//   --surface    card / sidebar background
//   --surface2   slightly lighter surface (inputs, topbar)
//   --border     lines, dividers
//   --orange     accent color (used everywhere as the "brand" color)
//   --orange-dim accent color at low opacity (glows, backgrounds)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface Theme {
  '--bg': string;
  '--surface': string;
  '--surface2': string;
  '--border': string;
  '--orange': string;
  '--orange-dim': string;
}

export const THEMES = {

  // ── DEFAULT ───────────────────────────────────────────
  orange: {
    '--bg':         '#000000',
    '--surface':    '#0a0a0a',
    '--surface2':   '#111111',
    '--border':     '#222222',
    '--orange':     '#D97706',
    '--orange-dim': '#92490430',
  },

  // ── MATRIX GREEN ──────────────────────────────────────
  matrix: {
    '--bg':         '#000000',
    '--surface':    '#050a05',
    '--surface2':   '#0a140a',
    '--border':     '#152515',
    '--orange':     '#22c55e',
    '--orange-dim': '#22c55e20',
  },

  // ── NEON PINK ─────────────────────────────────────────
  neon: {
    '--bg':         '#000000',
    '--surface':    '#0d001a',
    '--surface2':   '#16002c',
    '--border':     '#2d0059',
    '--orange':     '#ff00ff',
    '--orange-dim': '#ff00ff25',
  },

  // ── LIQUID GLASS CYBERPUNK ────────────────────────────
  cyberpunk: {
    '--bg':         '#050510',
    '--surface':    '#0a0a2040',   // semi-transparent for glass effect
    '--surface2':   '#12122e60',
    '--border':     '#00f5ff50',
    '--orange':     '#00f5ff',     // electric cyan accent
    '--orange-dim': '#00f5ff18',
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ADD YOUR NEXT THEME HERE — copy the block above
  // Example:
  //
  // blood: {
  //   '--bg':         '#0a0000',
  //   '--surface':    '#120000',
  //   '--surface2':   '#1a0000',
  //   '--border':     '#3a0000',
  //   '--orange':     '#ff2222',
  //   '--orange-dim': '#ff222220',
  // },
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

} satisfies Record<string, Theme>;

// ── Auto-derived — DO NOT EDIT these lines ───────────────
// Everything below reads from THEMES automatically.
// When you add a new theme above, these update on their own.

export type ThemeName = keyof typeof THEMES;
export const THEME_NAMES = Object.keys(THEMES) as ThemeName[];
export const THEME_COUNT = THEME_NAMES.length;
