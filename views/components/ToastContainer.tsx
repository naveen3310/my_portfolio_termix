// views/components/ToastContainer.tsx
// VIEW LAYER: Feature-tip popup notifications
//
// ✏️  TO CHANGE TOAST CONTENT:
//    Edit the toast messages in controllers/usePortfolioController.ts
//    Look for the "TOASTS — Feature tip popups" section
//    Just change the title and body strings — timing is in milliseconds

import React, { useEffect, useState } from 'react';
import { Toast } from '@/models/PortfolioState';

interface ToastItemProps {
  toast: Toast;
  onRemove: (id: number) => void;
}

// Individual toast with auto-shrinking progress bar
function ToastItem({ toast, onRemove }: ToastItemProps) {
  const [visible, setVisible] = useState(false);

  // Animate in on mount
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderLeft: '3px solid var(--orange)',
        borderRadius: '6px',
        padding: '14px 36px 14px 14px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.8)',
        width: '300px',
        position: 'relative',
        overflow: 'hidden',
        transform: visible ? 'translateX(0)' : 'translateX(120%)',
        opacity: visible ? 1 : 0,
        transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease',
        pointerEvents: 'auto',
      }}
    >
      {/* Close button */}
      <button
        onClick={() => onRemove(toast.id)}
        style={{
          position: 'absolute', top: '8px', right: '8px',
          background: 'none', border: 'none',
          color: 'var(--gray)', cursor: 'pointer',
          fontSize: '13px', lineHeight: 1,
          transition: 'color 0.15s',
          fontFamily: 'inherit',
        }}
        onMouseOver={(e) => (e.currentTarget.style.color = 'var(--white)')}
        onMouseOut={(e)  => (e.currentTarget.style.color = 'var(--gray)')}
      >
        ✕
      </button>

      {/* Title */}
      <div style={{
        fontSize: '12px', color: 'var(--orange)',
        fontWeight: 'bold', marginBottom: '5px',
        fontFamily: 'JetBrains Mono, monospace',
      }}>
        {toast.title}
      </div>

      {/* Body */}
      <div style={{
        fontSize: '11px', color: 'var(--gray)',
        lineHeight: '1.6',
        fontFamily: 'JetBrains Mono, monospace',
      }}>
        {toast.body}
      </div>
    </div>
  );
}

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: number) => void;
}

export default function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div style={{
      position: 'fixed',
      bottom: '72px',   // above the terminal toggle button
      right: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      zIndex: 9000,
      pointerEvents: 'none',
    }}>
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}
