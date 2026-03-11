// data/skills.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ✏️  ADD / EDIT SKILLS HERE
//    Each object = one card in the skills grid.
//    Fields:
//      heading — card title
//      icons   — array of tech icons (from devicons CDN)
//      badges  — simple text badges for things without icons
//
//    Icon src: https://devicons.github.io/devicon/
//    Simple icons: https://cdn.simpleicons.org/ICONNAME/ffffff
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import React from 'react';

export interface SkillIcon {
  title: string;
  src:   string;
  alt:   string;
  style?: React.CSSProperties;
  width?: number;
}

export interface SkillGroup {
  heading: string;
  icons:   SkillIcon[];
  badges?: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    heading: 'Languages',
    icons: [
      { title: 'C',          src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg',                              alt: 'C'    },
      { title: 'C++',        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',                     alt: 'C++'  },
      { title: 'Python',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',                           alt: 'Python' },
      { title: 'JavaScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',                   alt: 'JS'   },
      { title: 'Java',       src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',                               alt: 'Java' },
    ],
  },
  {
    heading: 'Backend & Auth',
    icons: [
      { title: 'Node.js',          src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',                         alt: 'Node'    },
      { title: 'Express.js',       src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',                       alt: 'Express', style: { filter: 'invert(1)' } },
      { title: 'FastAPI',          src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',                        alt: 'FastAPI' },
      { title: 'OpenAPI / Swagger',src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg',                 alt: 'OpenAPI', style: { filter: 'invert(1)' } },
    ],
    badges: ['JWT'],
  },
  {
    heading: 'AI & Machine Learning',
    icons: [
      { title: 'PyTorch',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',    alt: 'PyTorch'  },
      { title: 'NumPy',        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg',        alt: 'NumPy'    },
      { title: 'Pandas',       src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',      alt: 'Pandas',   style: { filter: 'invert(1)' } },
      { title: 'Scikit-Learn', src: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg',   alt: 'Sklearn',  width: 45 },
    ],
    badges: ['NLP'],
  },
  {
    heading: 'Databases & Ops',
    icons: [
      { title: 'PostgreSQL', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',                                              alt: 'PostgreSQL' },
      { title: 'MongoDB',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',                                                    alt: 'MongoDB'    },
      { title: 'AWS',        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',                 alt: 'AWS',        style: { filter: 'invert(1)' } },
      { title: 'Docker',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',                                                      alt: 'Docker'     },
      { title: 'Git',        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',                                                            alt: 'Git'        },
      { title: 'Linux',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg',                                                 alt: 'Linux'      },
      { title: 'Postman',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',                                             alt: 'Postman'    },
    ],
  },

  // ── ADD A NEW SKILL CARD BELOW ─────────────────────────
  // {
  //   heading: 'Tools',
  //   icons: [
  //     { title: 'VSCode', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg', alt: 'VSCode' },
  //   ],
  //   badges: ['Tmux', 'SSH'],
  // },
];
