import { useState, type CSSProperties } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { CORE_PILLARS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
  publicRepoCount: number;
}

const CORE_STACK_TILES = [
  { code: 'JV', name: 'Java' },
  { code: 'KT', name: 'Kotlin' },
  { code: 'SB', name: 'Spring Boot' },
  { code: 'KF', name: 'Apache Kafka' },
  { code: 'JC', name: 'Compose' },
  { code: 'PG', name: 'PostgreSQL' },
  { code: 'AW', name: 'Docker / AWS' },
  { code: 'PY', name: 'Python / ML' },
  { code: 'RC', name: 'React / TS' },
];

export function HeroSection({ onOpenResume, publicRepoCount }: HeroSectionProps) {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activePillar = CORE_PILLARS[activePillarIdx];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <section id="about" className="hero-section container" tabIndex={-1} style={{ scrollMarginTop: '8.25rem' }}>
      <div className="hero-grid">
        <div>
          <div className="status-pill hero-stagger" style={{ '--delay': '40ms' } as CSSProperties}>
            <span className="live-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <p className="hero-kicker hero-stagger" style={{ '--delay': '90ms' } as CSSProperties}>
            {PROFILE.name} · {PROFILE.location}
          </p>

          <h1 className="hero-title hero-stagger" style={{ '--delay': '140ms' } as CSSProperties}>
            {PROFILE.roleLine1}
            <span className="hero-title-serif">{PROFILE.roleLine2}</span>
          </h1>

          <p className="hero-lead hero-stagger" style={{ '--delay': '210ms' } as CSSProperties}>
            {PROFILE.summary}
          </p>

          <div className="hero-cta-row hero-stagger" style={{ '--delay': '270ms' } as CSSProperties}>
            <button type="button" className="btn btn-primary" onClick={onOpenResume}>
              <FileText size={18} aria-hidden="true" />
              Display Resume
            </button>

            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumeDownloadName}
              className="btn btn-outline"
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>

            <div className="hero-social-cluster" aria-label="Direct profiles">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="icon-circle"
                aria-label="GitHub profile (ehsaaaaan0)"
              >
                <Github size={18} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="icon-circle"
                aria-label="LinkedIn profile (ehsanabid0)"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="icon-circle"
                aria-label="Send email to ehsanabid0@gmail.com"
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-annotation hero-stagger" style={{ '--delay': '340ms' } as CSSProperties}>
            <svg width="52" height="24" viewBox="0 0 52 24" fill="none" aria-hidden="true">
              <path
                d="M2 16C14 19 29 14 48 6M48 6L39 4M48 6L43 14"
                stroke="#BC5F04"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Explore live architecture domains &amp; {publicRepoCount} GitHub repositories</span>
          </div>
        </div>

        {/* Interactive System Architecture Core */}
        <div
          className="arch-core-card hero-stagger"
          style={{ '--delay': '220ms' } as CSSProperties}
        >
          <div className="arch-core-tabs" role="tablist" aria-label="Engineering pillars">
            {CORE_PILLARS.map((pillar, idx) => (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={idx === activePillarIdx}
                className="arch-tab-btn"
                onClick={() => setActivePillarIdx(idx)}
              >
                <span className="arch-tab-code">{pillar.code}</span>
                <span className="arch-tab-label">{pillar.title.split(' ')[1] || pillar.title}</span>
              </button>
            ))}
          </div>

          <div className="arch-diagram-stage">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBlockEnd: '0.75rem',
                gap: '0.5rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    color: 'var(--ink-ivory)',
                  }}
                >
                  {activePillar.title}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    color: 'var(--ink-amber)',
                  }}
                >
                  {activePillar.subtitle}
                </div>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--palette-vermilion)',
                  border: '1px solid color-mix(in oklab, var(--palette-vermilion) 45%, transparent)',
                  padding: '0.2rem 0.55rem',
                  borderRadius: 'var(--radius-pill)',
                }}
              >
                ACTIVE TOPOLOGY
              </span>
            </div>

            <svg
              viewBox="0 0 360 190"
              width="100%"
              role="img"
              aria-label={`${activePillar.title} system topology diagram showing ${activePillar.nodes.join(', ')}`}
              style={{ display: 'block', maxBlockSize: '12.5rem' }}
            >
              <defs>
                <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F4442E" stopOpacity="0.34" />
                  <stop offset="65%" stopColor="#BC5F04" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#010001" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="180" cy="95" r="82" fill="url(#coreGlow)" />

              {/* Orbital architectural rings */}
              <g className="orbit-ring">
                <circle
                  cx="180"
                  cy="95"
                  r="66"
                  fill="none"
                  stroke="#874000"
                  strokeWidth="1"
                  strokeDasharray="5 7"
                />
              </g>
              <g className="orbit-ring-reverse">
                <circle
                  cx="180"
                  cy="95"
                  r="44"
                  fill="none"
                  stroke="#BC5F04"
                  strokeWidth="1.2"
                  strokeDasharray="3 5"
                  opacity="0.7"
                />
              </g>

              {/* Animated signal connectors */}
              <path
                d="M72 46 L180 95 L288 46"
                fill="none"
                stroke="#F4442E"
                strokeWidth="1.6"
                className="signal-flow"
              />
              <path
                d="M72 144 L180 95 L288 144"
                fill="none"
                stroke="#BC5F04"
                strokeWidth="1.6"
                className="signal-flow"
              />

              {/* Central Nucleus */}
              <circle cx="180" cy="95" r="24" fill="#2B0504" stroke="#F4442E" strokeWidth="2" />
              <text
                x="180"
                y="93"
                textAnchor="middle"
                fill="#F8EFEA"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                CORE
              </text>
              <text
                x="180"
                y="105"
                textAnchor="middle"
                fill="#F4442E"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
              >
                {activePillar.code}
              </text>

              {/* 4 Corner Nodes */}
              {[
                { x: 16, y: 28, label: activePillar.nodes[0] },
                { x: 244, y: 28, label: activePillar.nodes[1] },
                { x: 16, y: 128, label: activePillar.nodes[2] },
                { x: 244, y: 128, label: activePillar.nodes[3] },
              ].map((node, i) => (
                <g key={node.label}>
                  <rect
                    x={node.x}
                    y={node.y}
                    width="100"
                    height="32"
                    rx="8"
                    fill="#140202"
                    stroke={i % 2 === 0 ? '#F4442E' : '#BC5F04'}
                    strokeWidth="1.2"
                  />
                  <text
                    x={node.x + 50}
                    y={node.y + 19}
                    textAnchor="middle"
                    fill="#F8EFEA"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="arch-metrics-grid">
            {activePillar.metrics.map((metric) => (
              <div key={metric.label} className="arch-metric-cell">
                <span className="arch-metric-label">{metric.label}</span>
                <span className="arch-metric-val">{metric.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Contact & Core Stack Bar (inspired by ui-sample/image.png) */}
      <div className="bento-bar scroll-reveal">
        <div>
          <h2 className="bento-heading">Direct Channels</h2>
          <ul className="contact-list">
            <li className="contact-row">
              <span className="contact-icon-dot" aria-hidden="true">
                <Mail size={15} />
              </span>
              <a href={`mailto:${PROFILE.email}`} className="contact-link">
                {PROFILE.email}
              </a>
              <button
                type="button"
                className="copy-pill"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Check size={12} aria-hidden="true" /> Copied
                  </span>
                ) : (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Copy size={12} aria-hidden="true" /> Copy
                  </span>
                )}
              </button>
            </li>
            <li className="contact-row">
              <span className="contact-icon-dot" aria-hidden="true">
                <Github size={15} />
              </span>
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="contact-link">
                github.com/{PROFILE.githubUsername}
              </a>
            </li>
            <li className="contact-row">
              <span className="contact-icon-dot" aria-hidden="true">
                <Linkedin size={15} />
              </span>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="contact-link">
                linkedin.com/{PROFILE.linkedinHandle}
              </a>
            </li>
            <li className="contact-row">
              <span className="contact-icon-dot" aria-hidden="true">
                <MapPin size={15} />
              </span>
              <span>{PROFILE.location}</span>
            </li>
          </ul>
          <span className="visually-hidden" aria-live="polite">
            {copiedEmail ? 'Email address copied to clipboard.' : ''}
          </span>
        </div>

        <div>
          <h2 className="bento-heading">Core Engineering Stack</h2>
          <div className="stack-tile-grid">
            {CORE_STACK_TILES.map((tile) => (
              <div key={tile.name} className="stack-tile">
                <span className="stack-tile-icon" aria-hidden="true">
                  {tile.code}
                </span>
                <span className="stack-tile-name">{tile.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
