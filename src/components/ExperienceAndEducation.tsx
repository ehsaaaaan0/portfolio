import type { CSSProperties } from 'react';
import { GraduationCap, Microscope } from 'lucide-react';
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  RESEARCH_SPOTLIGHTS,
} from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="portfolio-section container" tabIndex={-1}>
        <div className="section-header-row">
          <div>
            <span className="section-kicker">/ Career Timeline</span>
            <h2 className="section-title">Engineering Experience</h2>
          </div>
          <div className="section-dashed-divider" aria-hidden="true" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--ink-sand)' }}>
            Backend Microservices · Native Android
          </span>
        </div>

        <div className="timeline-shell">
          <div className="timeline-track" aria-hidden="true">
            <div className="timeline-spine-active" />
          </div>

          {EXPERIENCE_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className="experience-card scroll-reveal"
              style={{ '--stagger-delay': `${idx * 70}ms` } as CSSProperties}
            >
              <span className="experience-node" aria-hidden="true" />

              <div className="exp-top">
                <div>
                  <h3 className="exp-role">{item.role}</h3>
                  <p className="exp-company">{item.company}</p>
                </div>
                <div className="exp-meta">
                  <span>{item.period}</span>
                  <span style={{ color: 'var(--ink-ash)' }}>{item.location}</span>
                </div>
              </div>

              <ul className="exp-bullets">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="tag-row">
                {item.stack.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="portfolio-section container" tabIndex={-1}>
        <div className="section-header-row">
          <div>
            <span className="section-kicker">/ Academic &amp; Static Analysis</span>
            <h2 className="section-title">Education &amp; Research</h2>
          </div>
          <div className="section-dashed-divider" aria-hidden="true" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--ink-sand)' }}>
            University of Vienna · University of Lahore
          </span>
        </div>

        <div className="edu-grid">
          {EDUCATION_ITEMS.map((edu, idx) => (
            <article
              key={edu.id}
              className="experience-card scroll-reveal"
              style={{ '--stagger-delay': `${idx * 70}ms` } as CSSProperties}
            >
              <div className="exp-top">
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <span className="contact-icon-dot" aria-hidden="true">
                    <GraduationCap size={16} />
                  </span>
                  <div>
                    <h3 className="exp-role">{edu.institution}</h3>
                    <p className="exp-company">{edu.degree}</p>
                  </div>
                </div>
                <div className="exp-meta">
                  <span>{edu.period}</span>
                  <span style={{ color: 'var(--ink-ash)' }}>{edu.location}</span>
                </div>
              </div>
              <p style={{ margin: 0, color: 'var(--ink-sand)', fontSize: '0.95rem' }}>{edu.thesis}</p>
            </article>
          ))}
        </div>

        <div className="research-grid">
          {RESEARCH_SPOTLIGHTS.map((item, idx) => (
            <article
              key={item.id}
              className="research-card scroll-reveal"
              style={{ '--stagger-delay': `${idx * 80}ms` } as CSSProperties}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Microscope size={18} color="#F4442E" aria-hidden="true" />
                  <h3 className="project-title" style={{ fontSize: '1.15rem' }}>
                    {item.title}
                  </h3>
                </div>
                <div className="research-metric-badge">
                  <span className="research-metric-val">{item.metric}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-sand)' }}>
                    {item.metricLabel}
                  </span>
                </div>
              </div>

              {/* Custom Research Visualization */}
              <div
                style={{
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  background: '#0A0101',
                  padding: '0.75rem',
                  overflow: 'hidden',
                }}
              >
                {item.visualType === 'qat' ? (
                  <svg
                    viewBox="0 0 380 94"
                    width="100%"
                    height="94"
                    role="img"
                    aria-label="PyTorch QAT latent weight oscillation waveform diagram"
                  >
                    <line x1="12" y1="47" x2="368" y2="47" stroke="#874000" strokeDasharray="4 4" strokeWidth="1" />
                    <g className="qat-wave-animate">
                      <path
                        d="M0 47 Q24 12, 48 47 T96 47 T144 47 T192 47 T240 47 T288 47 T336 47 T384 47 T432 47"
                        fill="none"
                        stroke="#F4442E"
                        strokeWidth="2.2"
                      />
                      <path
                        d="M0 47 Q24 26, 48 47 T96 47 T144 47 T192 47 T240 47 T288 47 T336 47 T384 47 T432 47"
                        fill="none"
                        stroke="#BC5F04"
                        strokeWidth="1.4"
                        opacity="0.75"
                      />
                    </g>
                    <text x="14" y="18" fill="#D4C0B6" fontSize="9" fontFamily="JetBrains Mono, monospace">
                      QUANTIZATION THRESHOLD // LATENT OSCILLATION TRACKER
                    </text>
                    <text x="14" y="84" fill="#BC5F04" fontSize="9" fontFamily="JetBrains Mono, monospace">
                      ResNet-18 · MobileNetV2 · MNIST/CIFAR · 99.2% Acc
                    </text>
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 380 94"
                    width="100%"
                    height="94"
                    role="img"
                    aria-label="APK bytecode disassembly and obfuscation detector diagram"
                  >
                    <rect x="8" y="8" width="110" height="78" rx="6" fill="#2B0504" stroke="#BC5F04" />
                    <text x="63" y="34" textAnchor="middle" fill="#F8EFEA" fontSize="10" fontFamily="JetBrains Mono, monospace">
                      classes.dex
                    </text>
                    <text x="63" y="54" textAnchor="middle" fill="#F4442E" fontSize="9" fontFamily="JetBrains Mono, monospace">
                      30 Real APKs
                    </text>
                    <text x="63" y="70" textAnchor="middle" fill="#D4C0B6" fontSize="8" fontFamily="JetBrains Mono, monospace">
                      Disassembler
                    </text>

                    <path d="M124 47 H172" stroke="#F4442E" strokeWidth="1.8" className="signal-flow" />

                    <rect x="176" y="8" width="196" height="78" rx="6" fill="#140202" stroke="#874000" />
                    <text x="190" y="28" fill="#F4442E" fontSize="9" fontFamily="JetBrains Mono, monospace">
                      [DETECTED] Hidden Control-Flow
                    </text>
                    <text x="190" y="48" fill="#F8EFEA" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
                      invoke-virtual/range v0..v4
                    </text>
                    <text x="190" y="68" fill="#BC5F04" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                      Bypasses standard scanner heuristics
                    </text>
                  </svg>
                )}
              </div>

              <p style={{ margin: 0, color: 'var(--ink-sand)', fontSize: '0.92rem' }}>{item.summary}</p>

              <div className="tag-row">
                {item.tags.map((tag) => (
                  <span key={tag} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
  );
}
