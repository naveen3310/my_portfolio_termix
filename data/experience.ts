// data/experience.ts
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ✏️  ADD / EDIT EXPERIENCE AND EDUCATION HERE
//    Each object = one card on the timeline.
//    Fields:
//      period  — date range shown at top
//      role    — job title or degree name
//      org     — company or university
//      desc    — description (string or multiline string)
//      tags    — optional skill/tech tags shown as badges
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface TimelineEntry {
  period: string;
  role:   string;
  org:    string;
  desc:   string;
  tags?:  string[];
}

export const EXPERIENCE: TimelineEntry[] = [
  {
    period: 'Jul. 2025 — Present',
    role:   "Master's Thesis: Fully Dynamic k-Center Clustering",
    org:    'Indian Institute of Technology Bhubaneswar',
    desc:
      '• Implementing the WWW 2018 dynamic k-center clustering algorithm with real-time insertions and deletions.\n' +
      '• Designed optimized data structures to achieve near-optimal clustering radius under dynamic updates.\n' +
      '• Studying update efficiency and robustness under different dynamic workload patterns.',
    tags: ['Algorithms', 'Dynamic Data Structures', 'Computational Geometry'],
  },
  {
    period: 'Jul. 2024 — May 2026',
    role:   'M.Tech. in Computer Science & Engineering',
    org:    'Indian Institute of Technology Bhubaneswar',
    desc:   'Pursuing Master of Technology with a focus on advanced algorithms, data structures, and intelligent systems.',
  },
  {
    period: 'Dec. 2021 — Feb. 2024',
    role:   'Master of Computer Applications (MCA)',
    org:    'Manipal University Jaipur',
    desc:   "Completed master's degree building a strong foundation in core computer science principles and software engineering.",
  },

  // ── ADD MORE ENTRIES BELOW ─────────────────────────────
  // {
  //   period: 'Jun. 2023 — Aug. 2023',
  //   role:   'Backend Intern',
  //   org:    'Some Company',
  //   desc:   'What you did here.',
  //   tags:   ['Node.js', 'PostgreSQL'],
  // },
];
