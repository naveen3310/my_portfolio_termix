// views/components/Topbar.tsx
// VIEW LAYER: Sticky top navigation bar

import React from 'react';
import { SectionId } from '@/models/PortfolioState';

interface TopbarProps {
  activeSection: SectionId;
  isAdmin: boolean;
}

export default function Topbar({ activeSection, isAdmin }: TopbarProps) {
  return (
    <div id="topbar">
      <div className="breadcrumb">
        ~/naveen/<span>{activeSection}</span>
      </div>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {isAdmin && (
          <span
            style={{
              fontSize: '10px',
              color: 'var(--sys-red)',
              padding: '4px 8px',
              border: '1px solid var(--sys-red)',
              borderRadius: '4px',
              fontWeight: 'bold',
              letterSpacing: '1px',
            }}
          >
            ROOT ACCESS
          </span>
        )}
        <button
          className="topbtn primary"
          onClick={() => window.open('https://github.com/naveen3310', '_blank', 'noopener,noreferrer')}
        >
          github ↗
        </button>
      </div>
    </div>
  );
}
