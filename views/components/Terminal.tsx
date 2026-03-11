// views/components/Terminal.tsx
// VIEW LAYER: Floating CLI terminal panel

import React, { RefObject } from 'react';
import { CliLine } from '@/models/PortfolioState';

interface TerminalProps {
  isOpen: boolean;
  isAdmin: boolean;
  cliOutput: CliLine[];
  cliInput: string;
  cliOutputRef: RefObject<HTMLDivElement>;
  cliInputRef: RefObject<HTMLInputElement>;
  onToggle: () => void;
  onInputChange: (val: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onSectionLinkClick: (cmd: string) => void;
}

export default function Terminal({
  isOpen,
  isAdmin,
  cliOutput,
  cliInput,
  cliOutputRef,
  cliInputRef,
  onToggle,
  onInputChange,
  onKeyDown,
  onSectionLinkClick,
}: TerminalProps) {
  const promptUser = isAdmin ? 'root' : 'naveen';

  return (
    <>
      <button id="cli-toggle" onClick={onToggle}>
        {isOpen ? '✕ close' : '⌨ terminal'}
      </button>

      <div id="cli-panel" className={isOpen ? 'open' : ''}>
        <div
          style={{
            padding: '8px 16px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: '11px', color: 'var(--gray)' }}>
            {promptUser}@portfolio: ~ — interactive terminal
          </span>
        </div>

        <div id="cli-output" ref={cliOutputRef}>
          {cliOutput.map((line, i) => (
            <div
              key={i}
              className={`cli-line out ${line.type}`}
              onClick={() =>
                line.type === 'section-link'
                  ? onSectionLinkClick(`cd ${line.text.replace('→ ', '')}`)
                  : undefined
              }
            >
              {line.text}
            </div>
          ))}
        </div>

        <div id="cli-input-row">
          <span style={{ color: isAdmin ? 'var(--sys-red)' : 'var(--green)' }}>
            {promptUser}@portfolio
          </span>
          :<span style={{ color: 'var(--cyan)' }}>~</span> $
          <input
            id="cli-input"
            ref={cliInputRef}
            value={cliInput}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            placeholder="type 'help'..."
          />
        </div>
      </div>
    </>
  );
}
