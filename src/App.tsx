import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { EducationSection, ExperienceSection } from './components/ExperienceAndEducation';
import { HeroSection } from './components/HeroSection';
import { OpenSourceAndSocial } from './components/OpenSourceAndSocial';
import { ProjectDialog } from './components/ProjectDialog';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeDialog } from './components/ResumeDialog';
import { SkillsAndFooter } from './components/SkillsAndFooter';
import { FeaturedProject, PROFILE } from './data/portfolioData';
import { useGitHubPortfolio } from './hooks/useGitHubPortfolio';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#open-source', label: 'Open Source' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
];

export function App() {
  const github = useGitHubPortfolio();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  // 1. Scroll progress bar fallback when CSS animation-timeline: scroll() is unavailable
  useEffect(() => {
    const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    if (!prefersMotion) return;

    if (!CSS.supports('animation-timeline', 'scroll()')) {
      const updateProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        document.documentElement.style.setProperty('--scroll-progress', pct.toFixed(4));
      };
      updateProgress();
      window.addEventListener('scroll', updateProgress, { passive: true });
      return () => window.removeEventListener('scroll', updateProgress);
    }
  }, []);

  // 2. Scroll-reveal IntersectionObserver fallback when view() timeline is unsupported
  useEffect(() => {
    const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    if (!prefersMotion || supportsViewTimeline) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.scroll-reveal'));
    elements.forEach((el) => el.classList.add('io-pending'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('io-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // 3. Scrollspy aria-current sync + IntersectionObserver fallback for scroll-target-group
  useEffect(() => {
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav-links a'));
    if (navLinks.length === 0) return;

    if (CSS.supports('scroll-target-group: auto')) {
      const syncAria = () => {
        const active = document.querySelector('.site-nav-links a:target-current');
        for (const link of navLinks) {
          link.setAttribute('aria-current', link === active ? 'true' : 'false');
        }
      };
      syncAria();
      document.addEventListener('scrollend', syncAria);
      window.addEventListener('hashchange', syncAria);
      return () => {
        document.removeEventListener('scrollend', syncAria);
        window.removeEventListener('hashchange', syncAria);
      };
    }

    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            for (const link of navLinks) {
              const isActive = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('target-current', isActive);
              link.setAttribute('aria-current', isActive ? 'true' : 'false');
            }
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // 4. Subtle pointer-reactive radial illumination (GPU CSS custom props, motion-safe)
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

    let rafId = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const xPct = ((e.clientX / window.innerWidth) * 100).toFixed(2);
        const yPct = ((e.clientY / window.innerHeight) * 100).toFixed(2);
        document.documentElement.style.setProperty('--pointer-x', `${xPct}%`);
        document.documentElement.style.setProperty('--pointer-y', `${yPct}%`);
        rafId = 0;
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <div className="ambient-grid-canvas" aria-hidden="true" />

      <header className="site-header">
        <a href="#about" className="skip-link visually-hidden">
          Skip to main content
        </a>

        <div className="container site-header-inner">
          <a href="#about" className="brand-mark" aria-label="Ehsan Abid home">
            <span>{PROFILE.mark}</span>
            <svg viewBox="0 0 80 12" fill="none" aria-hidden="true">
              <path
                d="M2 8.5C24 2.5 52 2 78 6.5"
                stroke="#F4442E"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="signature-stroke"
              />
            </svg>
          </a>

          <nav className="site-nav" aria-label="Primary">
            <ul className="site-nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <div className="dossier-badge" aria-hidden="true">
              <span className="dossier-key">Location</span>
              <span className="dossier-val">Vienna, AT</span>
              <span className="dossier-key">Focus</span>
              <span className="dossier-val">Backend · Android</span>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setResumeOpen(true)}
            >
              <FileText size={15} aria-hidden="true" />
              Resume
            </button>
          </div>
        </div>
      </header>

      <main>
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          publicRepoCount={github.user.public_repos}
        />

        <ExperienceSection />

        <ProjectsSection
          repos={github.repos}
          isLive={github.isLive}
          onInspectProject={(proj) => setSelectedProject(proj)}
        />

        <OpenSourceAndSocial github={github} />

        <EducationSection />

        <SkillsAndFooter onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ResumeDialog isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}

export default App;
