import React, { useEffect, useRef, useState } from 'react';
import { LandText } from './LandText';
import { prefersReducedMotion, useInView } from '../hooks/useInView';
import { navigate, PATHS } from '../state/router';
import { PROJECTS } from '../state/projects';

/**
 * Projects as a stack of file folders. Scrolling through the pinned section (or clicking
 * a tab, or the arrow keys on a tab) opens the next folder. Its photo ascends out of the
 * folder like a sheet being pulled up, keeps rising slowly while you scroll through it,
 * and its caption lands word by word. Clicking the open folder goes to its projects page. A closed folder lifts a little when pointed at.
 */
export const ProjectsSection: React.FC = () => {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const folderRefs = useRef<(HTMLElement | null)[]>([]);
  const { ref: foldersRef, inView } = useInView<HTMLDivElement>(0.3);

  useEffect(() => {
    const still = prefersReducedMotion();
    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      if (travel <= 0) return;
      const progress = Math.min(Math.max(-rect.top / travel, 0), 0.999);
      const at = progress * PROJECTS.length;
      setActive(Math.floor(at));
      if (still) return;
      // how far each folder's own stretch of scroll has run: drives the slow ascent of its photo
      folderRefs.current.forEach((el, i) => {
        el?.style.setProperty('--rise', Math.min(Math.max(at - i, 0), 1).toFixed(4));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const openFolder = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const travel = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (travel * (i + 0.5)) / PROJECTS.length, behavior: 'smooth' });
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key] ?? 0;
    const next = i + step;
    if (!step || next < 0 || next >= PROJECTS.length) return;
    e.preventDefault();
    openFolder(next);
    folderRefs.current[next]?.querySelector<HTMLElement>('.folder__tab')?.focus({ preventScroll: true });
  };

  return (
    <section id="projects-section" className="projects">
      <div ref={trackRef} className="projects__track" style={{ height: `${PROJECTS.length * 75 + 25}vh` }}>
        <div className="projects__pin">
          <span className="cross cross--projects" aria-hidden="true" />
          <h2 className="heading-xl projects__title land-heading" data-reveal>
            <LandText text="Projects" />
            <span className="red-dot land__dot">.</span>
          </h2>

          <div ref={foldersRef} className={`folders ${inView ? 'is-live' : ''}`}>
            {PROJECTS.map((folder, i) => (
              <article
                key={`${folder.tab}-${i}`}
                ref={(el) => {
                  folderRefs.current[i] = el;
                }}
                className={`folder folder--${folder.tone} ${i === active ? 'is-open' : ''} ${i < active ? 'is-past' : ''}`}
              >
                <button
                  className="folder__tab"
                  onClick={() => openFolder(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  aria-expanded={i === active}
                  aria-label={`Open ${folder.tab} folder`}
                >
                  <span>{folder.tab}</span>
                </button>
                <div className="folder__sheet">
                  <div className="folder__photo">
                    <img src={folder.image} alt={`${folder.tab} project`} decoding="async" />
                  </div>
                  <p className="folder__caption">
                    <span className="sr-only">{folder.caption}</span>
                    {folder.caption.split(' ').map((word, w) => (
                      <React.Fragment key={w}>
                        <span className="folder__word" aria-hidden="true">
                          <span style={{ '--w': w } as React.CSSProperties}>{word}</span>
                        </span>{' '}
                      </React.Fragment>
                    ))}
                  </p>
                  <a
                    className="folder__link"
                    href={`${PATHS.projects}#${folder.id}`}
                    tabIndex={i === active ? 0 : -1}
                    aria-label={`See ${folder.tab} projects`}
                    onClick={(e) => {
                      // let "open in a new tab" clicks through
                      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                      e.preventDefault();
                      navigate('projects', folder.id);
                    }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
