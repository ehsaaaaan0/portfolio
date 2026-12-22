import { useState, type CSSProperties } from 'react';
import { Download, FileText, Github, Linkedin, Mail, Pause, Play } from 'lucide-react';
import {
  INTERESTS,
  PROFILE,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
} from '../data/portfolioData';

const TICKER_ITEMS = [
  'Java',
  'Kotlin',
  'Spring Boot',
  'Apache Kafka',
  'gRPC',
  'PostgreSQL',
  'Jetpack Compose',
  'Dagger / Hilt',
  'Docker',
  'AWS CloudFormation',
  'PyTorch QAT',
  'Static Analysis (IaC)',
  'React / TypeScript',
];

export function SkillsAndFooter({ onOpenResume }: { onOpenResume: () => void }) {
  const [tickerPaused, setTickerPaused] = useState(false);

  return (
    <>
      <section id="skills" className="portfolio-section container" tabIndex={-1}>
        <div className="section-header-row">
          <div>
            <span className="section-kicker">/ Technical Arsenal</span>
            <h2 className="section-title">Skills &amp; Languages</h2>
          </div>
          <div className="section-dashed-divider" aria-hidden="true" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--ink-sand)' }}>
            7 Languages · Backend · Android · Cloud
          </span>
        </div>

        {/* Accessible Marquee with Pause/Play button (WCAG 2.2.2) */}
        <div className="marquee-section-bar">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setTickerPaused((prev) => !prev)}
          >
            {tickerPaused ? (
              <>
                <Play size={14} aria-hidden="true" /> Play ticker
              </>
            ) : (
              <>
                <Pause size={14} aria-hidden="true" /> Pause ticker
              </>
            )}
          </button>

          <div className="marquee-wrapper" aria-label="Highlighted engineering technologies">
            <div className="marquee-track" data-paused={tickerPaused}>
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="marquee-item">
                  <span className="marquee-dot" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, idx) => (
            <article
              key={group.id}
              className="skill-group-card scroll-reveal"
              style={{ '--stagger-delay': `${idx * 65}ms` } as CSSProperties}
            >
              <h3
                style={{
                  margin: '0 0 0.85rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--palette-vermilion)',
                }}
              >
                {group.label}
              </h3>
              <div className="tag-row">
                {group.items.map((skill) => (
                  <span key={skill} className="tech-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Spoken Languages & Community Interests */}
        <div
          className="skills-grid scroll-reveal"
          style={{ marginBlockStart: '1.25rem', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 20rem), 1fr))' }}
        >
          <article className="skill-group-card">
            <h3
              style={{
                margin: '0 0 0.85rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--ink-amber)',
              }}
            >
              Spoken Languages
            </h3>
            <div className="tag-row">
              {SPOKEN_LANGUAGES.map((entry) => (
                <span key={entry.language} className="tech-tag tech-tag-hot">
                  {entry.language}: {entry.level}
                </span>
              ))}
            </div>
          </article>

          <article className="skill-group-card">
            <h3
              style={{
                margin: '0 0 0.85rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--ink-amber)',
              }}
            >
              Engineering Interests
            </h3>
            <div className="tag-row">
              {INTERESTS.map((interest) => (
                <span key={interest} className="tech-tag">
                  {interest}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* Resume Display & Download CTA Band */}
      <section id="resume" className="portfolio-section container" tabIndex={-1} style={{ paddingBlockStart: '1rem' }}>
        <div className="resume-cta-banner scroll-reveal">
          <div>
            <span className="section-kicker">/ Curriculum Vitae</span>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.7rem, 1.3rem + 1.5vw, 2.5rem)' }}>
              Inspect or Download Full Resume
            </h2>
            <p style={{ margin: '0.6rem 0 0', maxWidth: '54ch', color: 'var(--ink-sand)' }}>
              View the formatted interactive CV sheet or embedded PDF directly in-page, or download a copy for offline review.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <button type="button" className="btn btn-primary" onClick={onOpenResume}>
              <FileText size={18} aria-hidden="true" />
              Display Resume
            </button>
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumeDownloadName}
              className="btn btn-amber"
            >
              <Download size={18} aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-mark" style={{ fontSize: '2.15rem' }}>
                {PROFILE.mark}
              </div>
              <p style={{ margin: '0.6rem 0 0', fontWeight: 600, color: 'var(--ink-ivory)' }}>
                {PROFILE.name}
              </p>
              <p style={{ margin: '0.2rem 0 1rem', fontSize: '0.9rem', color: 'var(--ink-sand)' }}>
                Backend, Android &amp; Systems Engineer · {PROFILE.location}
              </p>
              <div style={{ display: 'flex', gap: '0.55rem' }}>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-circle"
                  aria-label="GitHub profile"
                >
                  <Github size={17} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-circle"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin size={17} aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="icon-circle"
                  aria-label="Email Ehsan Abid"
                >
                  <Mail size={17} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div>
              <h2 className="bento-heading" style={{ marginBottom: '0.4rem' }}>
                Sections
              </h2>
              <ul className="footer-links">
                <li><a href="#about">Overview</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#open-source">Open Source</a></li>
                <li><a href="#education">Education</a></li>
                <li><a href="#skills">Skills</a></li>
              </ul>
            </div>

            <div>
              <h2 className="bento-heading" style={{ marginBottom: '0.4rem' }}>
                Capabilities
              </h2>
              <ul className="footer-links">
                <li><a href="#projects">Spring Boot &amp; Kafka</a></li>
                <li><a href="#projects">Kotlin &amp; Jetpack Compose</a></li>
                <li><a href="#education">Static Analysis (IaC / APK)</a></li>
                <li><a href="#open-source">Open-Source Contributions</a></li>
              </ul>
            </div>

            <div>
              <h2 className="bento-heading" style={{ marginBottom: '0.4rem' }}>
                Let&apos;s Work Together
              </h2>
              <p style={{ margin: '0.6rem 0 1.1rem', fontSize: '0.9rem', color: 'var(--ink-sand)' }}>
                Based in Vienna and open to backend, Android, and systems engineering roles.
              </p>
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary btn-sm">
                <Mail size={15} aria-hidden="true" />
                Get in Touch
              </a>
            </div>
          </div>

          <div
            style={{
              paddingBlockStart: '1.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.75rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              color: 'var(--ink-ash)',
            }}
          >
            <span>© {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; TypeScript.</span>
            <span>{PROFILE.email}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
