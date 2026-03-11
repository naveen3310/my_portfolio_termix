// views/sections/HeroSection.tsx
import React from 'react';
import { PROFILE } from '@/data/profile';

interface HeroSectionProps {
  onViewWork: () => void;
  onHireMe:   () => void;
}

export default function HeroSection({ onViewWork, onHireMe }: HeroSectionProps) {
  return (
    <section id="hero" className="section">
      <div className="ascii-wrapper">
        <pre className="ascii-name">{PROFILE.asciiName}</pre>
      </div>
      <div className="hero-title">
        {PROFILE.role}
        <br />
        <span style={{ color: 'var(--gray)' }}>{PROFILE.tagline}</span>
      </div>
      <p className="hero-desc">{PROFILE.bio}</p>
      <div style={{ display: 'flex', gap: '12px' }}>
        <button className="btn btn-primary" onClick={onViewWork}>▶ ./view-work</button>
        <button className="btn"             onClick={onHireMe  }>✉ ./hire-me</button>
      </div>
    </section>
  );
}
