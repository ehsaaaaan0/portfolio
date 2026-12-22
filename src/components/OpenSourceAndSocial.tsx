import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  GitMerge,
  GitPullRequest,
  Github,
  Linkedin,
  MessageSquareCode,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { GitHubState } from '../hooks/useGitHubPortfolio';

const LANG_COLORS = ['#F4442E', '#BC5F04', '#874000', '#D96B27', '#E68A4C', '#6A231B'];

export function OpenSourceAndSocial({ github }: { github: GitHubState }) {
  const [copiedLinkedin, setCopiedLinkedin] = useState(false);

  const handleCopyLinkedin = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.linkedinUrl);
      setCopiedLinkedin(true);
      setTimeout(() => setCopiedLinkedin(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="open-source" className="portfolio-section container" tabIndex={-1}>
      <div className="section-header-row">
        <div>
          <span className="section-kicker">/ Community &amp; Upstream</span>
          <h2 className="section-title">Open Source &amp; Networks</h2>
        </div>
        <div className="section-dashed-divider" aria-hidden="true" />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--ink-sand)' }}>
          {github.isLive ? `Live Synced · ${github.lastSynced}` : github.lastSynced}
        </span>
      </div>

      <div className="connect-split">
        {/* Connected GitHub Open Source Panel */}
        <article className="oss-panel scroll-reveal">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <span className="contact-icon-dot" aria-hidden="true">
                <Github size={18} />
              </span>
              <div>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                  GitHub Contributions
                </h3>
                <p style={{ margin: '0.15rem 0 0', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--ink-sand)' }}>
                  @{github.user.login} · {github.user.public_repos} Public Repositories
                </p>
              </div>
            </div>

            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
              GitHub Profile
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          {/* Language telemetry bar */}
          <div style={{ marginBlockStart: '1.25rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                color: 'var(--ink-ash)',
              }}
            >
              <span>REPOSITORY LANGUAGE MIX</span>
              <span>{github.languages.map((l) => `${l.name} ${l.pct}%`).slice(0, 3).join(' · ')}</span>
            </div>
            <div className="lang-bar" role="img" aria-label={`Language breakdown: ${github.languages.map((l) => `${l.name} ${l.pct}%`).join(', ')}`}>
              {github.languages.map((lang, idx) => (
                <div
                  key={lang.name}
                  style={{
                    inlineSize: `${Math.max(lang.pct, 4)}%`,
                    backgroundColor: LANG_COLORS[idx % LANG_COLORS.length],
                  }}
                />
              ))}
            </div>
            <div className="tag-row">
              {github.languages.map((lang, idx) => (
                <span key={lang.name} className="tech-tag" style={{ gap: '0.4rem' }}>
                  <span
                    aria-hidden="true"
                    style={{
                      inlineSize: '0.5rem',
                      blockSize: '0.5rem',
                      borderRadius: '50%',
                      backgroundColor: LANG_COLORS[idx % LANG_COLORS.length],
                    }}
                  />
                  {lang.name} ({lang.pct}%)
                </span>
              ))}
            </div>
          </div>

          {/* Upstream PRs & Issues */}
          <ul className="oss-list">
            {github.contributions.slice(0, 6).map((item) => (
              <li key={item.id} className="oss-item">
                <div className="oss-item-head">
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      color: 'var(--ink-amber)',
                    }}
                  >
                    {item.repo}
                  </span>
                  <span className="oss-status" data-status={item.status}>
                    {item.status === 'merged' ? (
                      <GitMerge size={12} aria-hidden="true" />
                    ) : item.kind === 'pr' ? (
                      <GitPullRequest size={12} aria-hidden="true" />
                    ) : (
                      <MessageSquareCode size={12} aria-hidden="true" />
                    )}
                    {item.status === 'merged' ? 'Merged PR' : item.kind === 'pr' ? 'Open PR' : 'Upstream Issue'}
                  </span>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: 'var(--ink-ivory)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    fontSize: '0.94rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <span>{item.title}</span>
                  <ArrowUpRight size={14} color="#F4442E" style={{ flexShrink: 0 }} aria-hidden="true" />
                </a>

                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-sand)' }}>{item.summary}</p>
              </li>
            ))}
          </ul>
        </article>

        {/* Connected LinkedIn Profile Card */}
        <aside className="linkedin-panel scroll-reveal" aria-label="LinkedIn engineering profile">
          <div className="linkedin-card-header">
            <div className="monogram-avatar" aria-hidden="true">
              EA
            </div>
            <div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                {PROFILE.name}
              </h3>
              <p style={{ margin: '0.15rem 0 0', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--palette-vermilion)' }}>
                linkedin.com/{PROFILE.linkedinHandle}
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1rem', marginBlockStart: '1.25rem' }}>
            <div>
              <span className="arch-metric-label">Profile Headline</span>
              <p style={{ margin: '0.35rem 0 0', fontSize: '0.92rem', color: 'var(--ink-ivory)', lineHeight: 1.5 }}>
                {PROFILE.githubBio}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.65rem',
              }}
            >
              <div className="arch-metric-cell">
                <span className="arch-metric-label">Base Location</span>
                <span className="arch-metric-val">Vienna, Austria</span>
              </div>
              <div className="arch-metric-cell">
                <span className="arch-metric-label">Current Degree</span>
                <span className="arch-metric-val">MSc CS · UniVie</span>
              </div>
              <div className="arch-metric-cell">
                <span className="arch-metric-label">Core Focus</span>
                <span className="arch-metric-val">Java · Kotlin</span>
              </div>
              <div className="arch-metric-cell">
                <span className="arch-metric-label">Languages</span>
                <span className="arch-metric-val">EN (C1) · DE (A2)</span>
              </div>
            </div>

            <div
              style={{
                padding: '0.9rem 1rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                background: 'color-mix(in oklab, var(--palette-void) 70%, var(--palette-oxblood))',
                fontSize: '0.84rem',
                color: 'var(--ink-sand)',
              }}
            >
              Connect on LinkedIn for backend engineering, Android mobile architecture, or research collaborations across Europe &amp; remote teams.
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                <Linkedin size={17} aria-hidden="true" />
                Connect on LinkedIn
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <button type="button" className="btn btn-outline" onClick={handleCopyLinkedin}>
                {copiedLinkedin ? (
                  <>
                    <Check size={15} aria-hidden="true" /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" /> Copy URL
                  </>
                )}
              </button>
            </div>
            <span className="visually-hidden" aria-live="polite">
              {copiedLinkedin ? 'LinkedIn profile URL copied to clipboard.' : ''}
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
