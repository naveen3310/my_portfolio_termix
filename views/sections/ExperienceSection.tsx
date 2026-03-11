// views/sections/ExperienceSection.tsx
import React from 'react';
import { EXPERIENCE } from '@/data/experience';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="section-label">cat experience.log</div>
      <div className="section-title">Experience &amp; <span className="accent">Education</span></div>

      <div className="timeline">
        {EXPERIENCE.map((item, i) => (
          <div key={i} className="timeline-item">
            <div className="tl-period">{item.period}</div>
            <div className="tl-role">{item.role}</div>
            <div className="tl-org">{item.org}</div>
            <div className="tl-desc" style={{ whiteSpace: 'pre-line' }}>{item.desc}</div>
            {item.tags && (
              <div className="tl-tags">
                {item.tags.map((tag) => (
                  <span key={tag} className="tl-tag">{tag}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
