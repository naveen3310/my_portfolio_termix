// views/sections/ProjectsSection.tsx
// VIEW LAYER: GitHub repositories section

import React from 'react';
import { GithubRepo } from '@/models/PortfolioState';

interface ProjectsSectionProps {
  repos: GithubRepo[];
}

export default function ProjectsSection({ repos }: ProjectsSectionProps) {
  return (
    <section id="projects" className="section">
      <div className="section-label">curl api.github.com/repos</div>
      <div className="section-title">
        Live <span className="accent">Repositories</span>
      </div>

      <div className="proj-grid">
        {repos.length > 0 ? (
          repos.map((repo) => (
            <div
              key={repo.id}
              className="proj-card"
              onClick={() => window.open(repo.html_url, '_blank', 'noopener,noreferrer')}
            >
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>{repo.name}</h3>
              <p
                style={{
                  fontSize: '12px',
                  color: 'var(--gray)',
                  marginBottom: '16px',
                  height: '40px',
                  overflow: 'hidden',
                }}
              >
                {repo.description || 'No description provided.'}
              </p>
              <div>
                {repo.language && <span className="proj-tag">{repo.language}</span>}
                <span className="proj-tag">⭐ {repo.stargazers_count}</span>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: 'var(--gray)' }}>Fetching repositories from GitHub...</p>
        )}
      </div>
    </section>
  );
}
