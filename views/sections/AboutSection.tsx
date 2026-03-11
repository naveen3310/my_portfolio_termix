// views/sections/AboutSection.tsx
import React from 'react';
import { PROFILE } from '@/data/profile';
import { AvailabilityStatus } from '@/models/PortfolioState';

interface AboutSectionProps {
  status: AvailabilityStatus;
}

export default function AboutSection({ status }: AboutSectionProps) {
  const isAvailable = status === 'available';

  return (
    <section id="about" className="section">
      <div className="section-label">cat about.json</div>
      <div className="section-title">Who I <span className="accent">Am</span></div>

      <div className="term-window glass">
        <div className="term-bar">
          <div className="term-dot" style={{ background: '#ef4444' }} />
          <div className="term-dot" style={{ background: '#f59e0b' }} />
          <div className="term-dot" style={{ background: '#22c55e' }} />
        </div>
        <div className="term-body" style={{ fontFamily: 'monospace' }}>
          <div>
            <span style={{ color: 'var(--green)'  }}>{ PROFILE.handle }@portfolio</span>:
            <span style={{ color: 'var(--cyan)'   }}>~</span> $ cat about.json
          </div>
          <div style={{ color: 'var(--gray)', whiteSpace: 'pre' }}>{
`{
  "name":      "${PROFILE.name}",
  "role":      "${PROFILE.role}",
  "education": "${PROFILE.education}",
  "domains":   ["Backend", "Machine Learning", "Systems"],
  "location":  "${PROFILE.location}",
  "available": `}
            <span style={{ color: isAvailable ? 'var(--green)' : 'var(--sys-red)' }}>
              {isAvailable ? 'true' : 'false'}
            </span>
            {'\n}'}
          </div>
        </div>
      </div>
    </section>
  );
}
