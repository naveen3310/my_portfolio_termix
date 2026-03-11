// models/PortfolioState.ts
// MODEL LAYER: All TypeScript interfaces and data shapes
//
// ✏️  ThemeName is NO LONGER defined here.
//    It lives in lib/themes.ts and is auto-derived from the THEMES object.
//    Adding a theme there automatically updates the type everywhere.

export type { ThemeName } from '@/lib/themes';

export type AvailabilityStatus = 'available' | 'unavailable';

// Firebase Firestore document shape
export interface GlobalState {
  status: AvailabilityStatus;
  visitorCount: number;
  globalTheme?: import('@/lib/themes').ThemeName;
}

// GitHub API response shape
export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
}

// Toast notification
export interface Toast {
  id: number;
  title: string;
  body: string;
}

// Terminal CLI line
export interface CliLine {
  text: string;
  type: '' | 'orange' | 'err' | 'cyan' | 'purple' | 'green' | 'white' | 'gray' | 'section-link' | 'inp';
}

// Contact form
export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

// Terminal game state
export interface HackGameState {
  target: number;
  attempts: number;
}

// Nav sections
export type SectionId = 'hero' | 'about' | 'skills' | 'projects' | 'experience' | 'contact';
export const SECTIONS: SectionId[] = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];

export const NAV_ITEMS: { label: string; id: SectionId }[] = [
  { label: 'home',       id: 'hero'       },
  { label: 'about',      id: 'about'      },
  { label: 'skills',     id: 'skills'     },
  { label: 'projects',   id: 'projects'   },
  { label: 'experience', id: 'experience' },
  { label: 'contact',    id: 'contact'    },
];
