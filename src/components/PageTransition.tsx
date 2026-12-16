import React, { useEffect, useState } from 'react';
import { currentPath, goToPath, PATHS, scrollToSection, type Route } from '../state/router';
import { prefersReducedMotion } from '../hooks/useInView';

type Stage = 'idle' | 'land' | 'reveal';

const LABEL: Record<Route, string> = { home: 'Home.', projects: 'Projects.', blog: 'Blog.', about: 'About Us.', post: 'Blog.' };

/**
 * Prototype "Page transition animation": the destination's name drops in letter by
 * letter and lands mid-screen, the dark background follows up behind it, the page
 * swaps underneath, then letters and background lift away to reveal it.
 */
export const PageTransition: React.FC = () => {
  const [stage, setStage] = useState<Stage>('idle');
  const [label, setLabel] = useState('');
  const [run, setRun] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    const onNavigate = (e: Event) => {
      const { route, sectionId } = (e as CustomEvent<{ route: Route; sectionId?: string }>).detail;
      const current = currentPath();

      // In-page jumps on the same page don't need the transition.
      if (PATHS[route] === current) {
        if (sectionId) scrollToSection(sectionId);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const swap = () => {
        goToPath(route, route === 'projects' && sectionId ? `#${sectionId}` : '');
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (sectionId && route !== 'projects') {
          // jump while the curtain still covers the page, and again once pictures above have their height
          requestAnimationFrame(() => scrollToSection(sectionId, 'instant'));
          timers.push(setTimeout(() => scrollToSection(sectionId, 'instant'), 600));
        }
      };

      if (prefersReducedMotion()) {
        swap();
        return;
      }

      timers.forEach(clearTimeout);
      setLabel(LABEL[route]);
      setRun((r) => r + 1);
      setStage('land');
      timers.push(setTimeout(() => { swap(); setStage('reveal'); }, 1250));
      timers.push(setTimeout(() => setStage('idle'), 2250));
    };

    window.addEventListener('nst:navigate', onNavigate);
    return () => {
      window.removeEventListener('nst:navigate', onNavigate);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className={`page-curtain page-curtain--${stage}`} aria-hidden="true">
      <span className="page-curtain__bg" />
      {stage !== 'idle' && (
        <span key={run} className="page-curtain__word">
          {[...label].map((ch, i) => (
            <span
              key={i}
              className="page-curtain__char"
              style={{ '--i': i, '--r': `${((i * 37) % 23) - 11}deg` } as React.CSSProperties}
            >
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </span>
      )}
    </div>
  );
};
