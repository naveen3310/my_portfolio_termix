// views/components/Sidebar.tsx
// VIEW LAYER: Navigation sidebar

import React from 'react';
import { SectionId, NAV_ITEMS, AvailabilityStatus } from '@/models/PortfolioState';

interface SidebarProps {
  activeSection: SectionId;
  status: AvailabilityStatus;
  onNavigate: (id: string) => void;
}

export default function Sidebar({ activeSection, status, onNavigate }: SidebarProps) {
  return (
    <nav id="sidebar">
      <div id="sidebar-header">
        <div className="sidebar-logo">naveen</div>
        <div className="sidebar-sub">software engineer</div>
      </div>

      <div id="nav-links">
        {NAV_ITEMS.map(({ label, id }) => {
          const isActive = activeSection === id;
          return (
            <a
              key={id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onNavigate(id)}
            >
              <span className="nav-cmd">{isActive ? '~' : '$'}</span>
              <span className="nav-dot" />
              <span>{label}</span>
            </a>
          );
        })}
      </div>

      <div id="sidebar-footer">
        <div>
          <span
            className={`status-dot ${
              status === 'available' ? 'status-available' : 'status-unavailable'
            }`}
          />
          {status === 'available' ? 'open to work' : 'currently busy'}
        </div>
        <div>IST</div>
      </div>
    </nav>
  );
}
