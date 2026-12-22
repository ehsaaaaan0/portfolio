import { useId, useState } from 'react';
import { Download, ExternalLink, FileCode2, FileText, Printer, X } from 'lucide-react';
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  FEATURED_PROJECTS,
  INTERESTS,
  PROFILE,
  RESEARCH_SPOTLIGHTS,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
} from '../data/portfolioData';
import { useDialogModal } from '../hooks/useDialogModal';
import { runViewTransition } from '../utils/dialogHelpers';

interface ResumeDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeDialog({ isOpen, onClose }: ResumeDialogProps) {
  const titleId = useId();
  const [viewMode, setViewMode] = useState<'formatted' | 'pdf'>('formatted');
  const { dialogRef, requestAnimatedClose } = useDialogModal(isOpen, onClose);

  const switchMode = (mode: 'formatted' | 'pdf') => {
    runViewTransition(() => {
      setViewMode(mode);
    });
  };

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-dialog"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="dialog-header">
        <div>
          <h1
            id={titleId}
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              fontWeight: 700,
            }}
          >
            {PROFILE.name} — Curriculum Vitae
          </h1>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--ink-sand)' }}>
            {PROFILE.location} · {PROFILE.email}
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
          <div className="filter-bar" role="group" aria-label="Resume view mode">
            <button
              type="button"
              className="filter-btn"
              aria-pressed={viewMode === 'formatted'}
              onClick={() => switchMode('formatted')}
            >
              <FileCode2 size={14} style={{ verticalAlign: '-2px', marginInlineEnd: '0.35rem' }} aria-hidden="true" />
              Structured View
            </button>
            <button
              type="button"
              className="filter-btn"
              aria-pressed={viewMode === 'pdf'}
              onClick={() => switchMode('pdf')}
            >
              <FileText size={14} style={{ verticalAlign: '-2px', marginInlineEnd: '0.35rem' }} aria-hidden="true" />
              Original PDF
            </button>
          </div>

          <a
            href={PROFILE.resumePdfUrl}
            download={PROFILE.resumeDownloadName}
            className="btn btn-primary btn-sm"
          >
            <Download size={15} aria-hidden="true" />
            Download PDF
          </a>

          {viewMode === 'formatted' && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={15} aria-hidden="true" />
              Print
            </button>
          )}

          <button
            type="button"
            className="icon-circle"
            style={{ minInlineSize: '2.35rem', minBlockSize: '2.35rem' }}
            onClick={requestAnimatedClose}
            aria-label="Close resume dialog"
            autoFocus
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="dialog-body">
        {viewMode === 'formatted' ? (
          <article className="resume-paper">
            <header style={{ textAlign: 'center', marginBlockEnd: '1.25rem' }}>
              <h2
                style={{
                  margin: 0,
                  border: 0,
                  padding: 0,
                  fontSize: '1.65rem',
                  textTransform: 'none',
                  letterSpacing: '-0.02em',
                  color: '#010001',
                }}
              >
                {PROFILE.name}
              </h2>
              <p style={{ margin: '0.2rem 0', fontSize: '0.92rem', color: '#2B0504' }}>{PROFILE.location}</p>
              <p style={{ margin: 0, fontSize: '0.86rem', color: '#4A1812' }}>
                <a href={`mailto:${PROFILE.email}`} style={{ color: '#874000' }}>
                  {PROFILE.email}
                </a>{' '}
                |{' '}
                <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" style={{ color: '#874000' }}>
                  github.com/{PROFILE.githubUsername}
                </a>{' '}
                |{' '}
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" style={{ color: '#874000' }}>
                  linkedin.com/{PROFILE.linkedinHandle}
                </a>
              </p>
            </header>

            <h2>Experience</h2>
            <div style={{ display: 'grid', gap: '0.9rem' }}>
              {EXPERIENCE_ITEMS.map((exp) => (
                <div key={exp.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.35rem' }}>
                    <strong>
                      {exp.company} — <em>{exp.role}</em>
                    </strong>
                    <span style={{ fontSize: '0.86rem', color: '#4A1812' }}>
                      {exp.location} · {exp.period}
                    </span>
                  </div>
                  <ul style={{ margin: '0.35rem 0 0', paddingInlineStart: '1.2rem', fontSize: '0.9rem', lineHeight: 1.45 }}>
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2>Projects</h2>
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              {FEATURED_PROJECTS.slice(0, 4).map((proj) => (
                <div key={proj.id}>
                  <strong>{proj.title}</strong> |{' '}
                  <span style={{ fontSize: '0.86rem', color: '#4A1812' }}>{proj.stack.join(', ')}</span>
                  <p style={{ margin: '0.15rem 0 0', fontSize: '0.9rem' }}>{proj.description}</p>
                </div>
              ))}
            </div>

            <h2>Education</h2>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {EDUCATION_ITEMS.map((edu) => (
                <div key={edu.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.35rem' }}>
                    <strong>
                      {edu.institution} — <em>{edu.degree}</em>
                    </strong>
                    <span style={{ fontSize: '0.86rem', color: '#4A1812' }}>
                      {edu.location} · {edu.period}
                    </span>
                  </div>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.9rem' }}>{edu.thesis}</p>
                </div>
              ))}
              <ul style={{ margin: '0.25rem 0 0', paddingInlineStart: '1.2rem', fontSize: '0.9rem' }}>
                {RESEARCH_SPOTLIGHTS.map((r) => (
                  <li key={r.id}>
                    <strong>{r.title}:</strong> {r.summary}
                  </li>
                ))}
              </ul>
            </div>

            <h2>Skills</h2>
            <div style={{ display: 'grid', gap: '0.35rem', fontSize: '0.88rem' }}>
              {SKILL_GROUPS.map((g) => (
                <p key={g.id} style={{ margin: 0 }}>
                  <strong>{g.label}:</strong> {g.items.join(', ')}
                </p>
              ))}
              <p style={{ margin: 0 }}>
                <strong>Spoken languages:</strong> {SPOKEN_LANGUAGES.map((l) => l.language + ' (' + l.level.split(' ')[0] + ')').join(', ')}
              </p>
              <p style={{ margin: 0 }}>
                <strong>Interests:</strong> {INTERESTS.join(', ')}
              </p>
            </div>
          </article>
        ) : (
          <div style={{ display: 'grid', gap: '0.9rem' }}>
            <iframe
              title="Ehsan Abid Curriculum Vitae PDF"
              src={PROFILE.resumePdfUrl}
              className="resume-pdf-frame"
            />
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                fontSize: '0.86rem',
                color: 'var(--ink-sand)',
              }}
            >
              <span>If inline PDF preview is disabled by your browser settings, open or download directly:</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <a
                  href={PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  Open in Tab <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.resumePdfUrl}
                  download={PROFILE.resumeDownloadName}
                  className="btn btn-primary btn-sm"
                >
                  <Download size={14} aria-hidden="true" />
                  Download
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
