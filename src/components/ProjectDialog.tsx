import { useId } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { FeaturedProject } from '../data/portfolioData';
import { useDialogModal } from '../hooks/useDialogModal';
import { ProjectPreviewGraphic } from './ProjectPreviews';

interface ProjectDialogProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const titleId = useId();
  const { dialogRef, requestAnimatedClose } = useDialogModal(Boolean(project), onClose);

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-dialog"
      style={{ maxInlineSize: 'min(92vw, 48rem)' }}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <>
          <div className="dialog-header">
            <div>
              <span className="project-category-pill">{project.categoryLabel}</span>
              <h1
                id={titleId}
                style={{
                  margin: '0.2rem 0 0',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                }}
              >
                {project.title}
              </h1>
            </div>

            <button
              type="button"
              className="icon-circle"
              style={{ minInlineSize: '2.35rem', minBlockSize: '2.35rem' }}
              onClick={requestAnimatedClose}
              aria-label="Close project brief"
              autoFocus
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="dialog-body" style={{ display: 'grid', gap: '1.2rem' }}>
            <div className="project-preview-window" style={{ borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
              <ProjectPreviewGraphic type={project.previewType} />
            </div>

            <div>
              <h2 style={{ margin: '0 0 0.45rem', fontSize: '0.95rem', color: 'var(--ink-amber)', fontFamily: 'var(--font-mono)' }}>
                SYSTEM ARCHITECTURE
              </h2>
              <p style={{ margin: 0, color: 'var(--ink-ivory)', lineHeight: 1.6 }}>
                {project.architectureNote}
              </p>
            </div>

            <div>
              <h2 style={{ margin: '0 0 0.55rem', fontSize: '0.95rem', color: 'var(--ink-amber)', fontFamily: 'var(--font-mono)' }}>
                ENGINEERING HIGHLIGHTS
              </h2>
              <ul className="exp-bullets" style={{ marginBottom: 0 }}>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="tag-row">
              {project.stack.map((tech) => (
                <span key={tech} className="tech-tag tech-tag-hot">
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingBlockStart: '0.4rem' }}>
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                  View Primary Repository
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {project.secondaryGithubUrl && (
                <a href={project.secondaryGithubUrl} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                  Spring AI + Keycloak Repo
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
