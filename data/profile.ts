// data/profile.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ✏️  ALL PERSONAL INFO LIVES HERE
//    Change your name, role, bio, links — everything updates
//    across the whole site automatically.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const PROFILE = {
  name:       'Naveen Kumar',
  handle:     'naveen',
  role:       'Software Engineer',
  tagline:    'Backend · ML · Systems',
  email: "naveen[at]gmail[dot]com",
  education:  'M.Tech CSE @ IIT Bhubaneswar',
  location:   'India',

  bio: `I build backend systems, train models, and write software that actually works in
production. Comfortable across the stack — from C++ OS-level code to REST APIs to
Machine Learning pipelines.`,

  // ASCII art rendered in hero — change to your own if you want
  asciiName: ` ███╗   ██╗ █████╗ ██╗   ██╗███████╗███████╗███╗   ██╗
 ████╗  ██║██╔══██╗██║   ██║██╔════╝██╔════╝████╗  ██║
 ██╔██╗ ██║███████║██║   ██║█████╗  █████╗  ██╔██╗ ██║
 ██║╚██╗██║██╔══██║╚██╗ ██╔╝██╔══╝  ██╔══╝  ██║╚██╗██║
 ██║ ╚████║██║  ██║ ╚████╔╝ ███████╗███████╗██║ ╚████║
 ╚═╝  ╚═══╝╚═╝  ╚═╝  ╚═══╝  ╚══════╝╚══════╝╚═╝  ╚═══╝`,

  // Social links shown in contact section
  socials: [
    {
      title: 'GitHub',
      href:  'https://github.com/naveen3310',
      icon:  'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
      style: { filter: 'invert(1)' } as React.CSSProperties,
    },
    {
      title: 'LeetCode',
      href:  'https://leetcode.com/u/naveenkumar3310/',
      icon:  'https://cdn.simpleicons.org/leetcode/ffffff',
      style: {} as React.CSSProperties,
    },
    {
      title: 'LinkedIn',
      href:  'https://linkedin.com/in/naveen-k5',
      icon:  'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg',
      style: {} as React.CSSProperties,
    },
  ],

  // GitHub username for fetching repos
  githubUsername: 'naveen3310',

  // Page metadata
  siteTitle:       'Naveen Kumar — Software Engineer',
  siteDescription: 'Software Engineer specializing in Backend, ML and Systems.',
} as const;
