import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, FolderGit2, Layers } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  FeaturedProject,
  GitHubRepoItem,
  PROFILE,
  ProjectCategory,
} from '../data/portfolioData';
import { runViewTransition } from '../utils/dialogHelpers';
import { ProjectPreviewGraphic } from './ProjectPreviews';

interface ProjectsSectionProps {
  repos: GitHubRepoItem[];
  isLive: boolean;
  onInspectProject: (project: FeaturedProject) => void;
}

const FILTERS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'All Works' },
  { id: 'backend', label: 'Backend & Cloud' },
  { id: 'android', label: 'Android & AR' },
  { id: 'ai-tooling', label: 'AI & Tooling' },
];

export function ProjectsSection({ repos, isLive, onInspectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [showAllRepos, setShowAllRepos] = useState(false);

  const visibleProjects =
    activeFilter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeFilter);

  const displayedRepos = showAllRepos ? repos : repos.slice(0, 6);

  const handleFilterChange = (category: ProjectCategory) => {
    runViewTransition(() => {
      setActiveFilter(category);
    });
  };

  return (
    <section id="projects" className="portfolio-section container" tabIndex={-1}>
      <div className="section-header-row">
        <div>
          <span className="section-kicker">/ Selected Works</span>
          <h2 className="section-title">Featured Engineering</h2>
        </div>

        <div className="section-dashed-divider" aria-hidden="true" />

        <div className="filter-bar" role="group" aria-label="Filter projects by domain">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className="filter-btn"
              aria-pressed={activeFilter === filter.id}
              onClick={() => handleFilterChange(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project, index) => (
          <article
            key={project.id}
            className="project-card scroll-reveal"
            style={
              {
                viewTransitionName: `project-card-${project.id}`,
                '--stagger-delay': `${index * 65}ms`,
              } as CSSProperties
            }
          >
            <div className="project-preview-window">
              <ProjectPreviewGraphic type={project.previewType} />
            </div>

            <div className="project-card-body">
              <div className="project-top-meta">
                <span className="project-category-pill">{project.categoryLabel}</span>
                <span className="project-source-badge">{project.sourceBadge}</span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="tag-row" style={{ marginBlockEnd: '0.85rem' }}>
                {project.stack.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-footer">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onInspectProject(project)}
                >
                  <Layers size={15} aria-hidden="true" />
                  Architecture Brief
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-amber btn-sm"
                  >
                    Repository
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Connected GitHub Repositories Index */}
      <div className="github-repos-drawer scroll-reveal">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <FolderGit2 size={18} color="#F4442E" aria-hidden="true" />
              <h3
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                }}
              >
                Connected GitHub Repositories ({PROFILE.githubUsername})
              </h3>
            </div>
            <p style={{ margin: '0.3rem 0 0', fontSize: '0.86rem', color: 'var(--ink-sand)' }}>
              {isLive
                ? 'Synced live from GitHub REST API — non-fork engineering repositories.'
                : 'Showing verified repository index from github.com/ehsaaaaan0.'}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            {repos.length > 6 && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setShowAllRepos((prev) => !prev)}
              >
                {showAllRepos ? (
                  <>
                    Show Fewer <ChevronUp size={15} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Explore More ({repos.length}) <ChevronDown size={15} aria-hidden="true" />
                  </>
                )}
              </button>
            )}

            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
              All on GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="repo-mini-grid">
          {displayedRepos.map((repo) => (
            <a
              key={repo.full_name}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="repo-mini-card"
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--ink-ivory)',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {repo.name}
                </span>
                <ArrowUpRight size={15} color="#F4442E" style={{ flexShrink: 0 }} aria-hidden="true" />
              </div>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.82rem',
                  color: 'var(--ink-sand)',
                  lineHeight: 1.45,
                }}
              >
                {repo.description
                  ? repo.description.replace(/\*\*/g, '')
                  : repo.language
                    ? `${repo.language} engineering repository on GitHub.`
                    : 'Multi-stack software engineering repository on GitHub.'}
              </p>

              <div
                style={{
                  marginBlockStart: 'auto',
                  paddingBlockStart: '0.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--ink-amber)',
                }}
              >
                <span>{repo.language || 'Multi-stack'}</span>
                <span>Updated {repo.pushed_at.slice(0, 7)}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
