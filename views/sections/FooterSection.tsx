// views/sections/FooterSection.tsx
// VIEW LAYER: Footer with visitor count

import React from 'react';

interface FooterSectionProps {
  visitorCount: number;
}

export default function FooterSection({ visitorCount }: FooterSectionProps) {
  return (
    <footer
      style={{
        padding: '24px 48px',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '11px',
        color: 'var(--gray)',
        background: 'var(--surface)',
      }}
    >
      <div>
        <span style={{ color: 'var(--green)' }}>sys.metrics</span>
        <span style={{ margin: '0 8px' }}>|</span>
        total_unique_visitors:{' '}
        <span style={{ color: 'var(--orange)', fontWeight: 'bold' }}>{visitorCount}</span>
      </div>
      <div>© {new Date().getFullYear()} NAVEEN</div>
    </footer>
  );
}
