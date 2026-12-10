import React from 'react';
import { navigate } from '../state/router';
import { LandText } from './LandText';

export const BlogPage: React.FC = () => (
  <main className="page page--blog">
    <div className="page__band" />
    <section className="blog">
      <div className="blog__head">
        <h1 className="blog__title land-heading" data-reveal>
          <LandText text="Blog." />
        </h1>
        <p className="blog__intro" data-reveal style={{ transitionDelay: '350ms' }}>
          Our blog delivers actionable tips to help
          <br />
          you build a powerful, timeless brand.
        </p>
      </div>
      <div className="blog__grid">
        <article className="blog-card blog-card--feature" data-reveal style={{ transitionDelay: '350ms' }}>
          <button className="blog-card__link" onClick={() => navigate('post')}>
            <span className="blog-card__media">
              <img src="/blog/transparent-storytelling.jpg" alt="" decoding="async" />
            </span>
            <h2 className="blog-card__title">Transparent Storytelling Builds Unforgettable Brands</h2>
            <time className="blog-card__date" dateTime="2026-07-20">Jul 20, 2026</time>
          </button>
        </article>
      </div>
    </section>
  </main>
);
