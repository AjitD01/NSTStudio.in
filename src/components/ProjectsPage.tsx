import React, { useEffect, useState } from 'react';
import { navigate } from '../state/router';
import { PROJECTS } from '../state/projects';

const fromAddress = () => {
  const i = PROJECTS.findIndex((p) => `#${p.id}` === window.location.hash);
  return i < 0 ? 0 : i;
};

/** Opened from a home page folder: a tab per category, three project cards and one wide picture. */
export const ProjectsPage: React.FC = () => {
  const [active, setActive] = useState(fromAddress);
  const project = PROJECTS[active];

  useEffect(() => {
    const sync = () => setActive(fromAddress());
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  // on phones the tabs scroll sideways: keep the chosen one in sight
  useEffect(() => {
    const tab = document.getElementById(`tab-${project.id}`);
    const bar = tab?.parentElement;
    if (tab && bar) bar.scrollLeft = tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2;
  }, [project.id]);

  const open = (i: number) => {
    setActive(i);
    // replace, not push: Back returns to the page the visitor came from
    window.history.replaceState(null, '', `#${PROJECTS[i].id}`);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + PROJECTS.length) % PROJECTS.length;
    open(next);
    document.getElementById(`tab-${PROJECTS[next].id}`)?.focus();
  };

  return (
    <main className="page page--projects">
      <div className="page__band" />
      <section className="work">
        <h1 className="sr-only">Projects</h1>
        <button className="work__back" onClick={() => navigate('home', 'projects-section')} aria-label="Back to the home page">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6" /></svg>
        </button>

        <div className="work__tabs" role="tablist" aria-label="Project categories">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              id={`tab-${p.id}`}
              className={`work__tab ${i === active ? 'is-active' : ''}`}
              role="tab"
              aria-selected={i === active}
              aria-controls="work-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => open(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {p.tab}
              <span className="work__dot">.</span>
            </button>
          ))}
        </div>

        <div key={project.id} id="work-panel" className="work__panel" role="tabpanel" aria-labelledby={`tab-${project.id}`}>
          <p className="work__caption">{project.caption}</p>
          <div className="work__grid">
            {project.items.map((item) => (
              <article key={item.title} className="work-card">
                <div className="work-card__media">
                  <img src={item.image} alt={item.title} decoding="async" />
                </div>
                <p className="work-card__kind">{item.kind}</p>
                <h2 className="work-card__title">{item.title}</h2>
              </article>
            ))}
          </div>
          <img className="work__wide" src={project.wide.image} alt={project.wide.alt} decoding="async" />
        </div>
      </section>
    </main>
  );
};
