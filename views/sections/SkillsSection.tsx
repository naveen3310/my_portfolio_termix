// views/sections/SkillsSection.tsx
import React from 'react';
import { SKILLS, SkillGroup } from '@/data/skills';

function SkillCard({ heading, icons, badges = [] }: SkillGroup) {
  return (
    <div className="card glass">
      <h4 style={{ color: 'var(--orange)', marginBottom: '16px', fontSize: '11px', textTransform: 'uppercase' }}>
        {heading}
      </h4>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
        {icons.map((icon) => (
          <img key={icon.title} title={icon.title} src={icon.src}
            width={icon.width || 40} alt={icon.alt} style={icon.style} />
        ))}
        {badges.map((badge) => (
          <span key={badge} className="badge">{badge}</span>
        ))}
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="section-label">cat skills.txt</div>
      <div className="section-title">Tech <span className="accent">Stack</span></div>
      <div className="grid-2">
        {SKILLS.map((group) => (
          <SkillCard key={group.heading} {...group} />
        ))}
      </div>
    </section>
  );
}
