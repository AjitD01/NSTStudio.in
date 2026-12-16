import React from 'react';
import { LandText } from './LandText';
import { navigate } from '../state/router';

/** One run of the ticker; it is printed twice so the scroll can loop without a gap. */
const Ticker: React.FC = () => (
  <span className="offer-banner__run">
    {Array.from({ length: 6 }, (_, i) => (
      <span key={i}>Limited time offer</span>
    ))}
  </span>
);

export const ServicesSection: React.FC = () => (
  <section id="services-section" className="service">
    <h2 className="heading-xl service__title land-heading" data-reveal>
      <LandText text="Service" />
      <span className="red-dot land__dot">.</span>
    </h2>
    <button
      type="button"
      className="offer-banner"
      onClick={() => navigate('home', 'contact-section')}
      data-reveal
    >
      {/* the studio's reel; a second copy, cut to the circle of holes, turns on the hub.
          The words on top follow the studio's artboard. */}
      <img className="offer-banner__art" src="/proto/service-reel.webp" alt="" width="1920" height="1098" />
      <img className="offer-banner__art offer-banner__spin" src="/proto/service-reel.webp" alt="" />
      <span className="sr-only">Limited time offer. Contact us about </span>
      <span className="offer-banner__ticker" aria-hidden="true">
        <Ticker />
        <Ticker />
      </span>
      <span className="offer-banner__words">
        <span className="offer-banner__brand">Branding</span>{' '}
        <em className="offer-banner__on">on your</em>{' '}
        <span className="offer-banner__budget">budget</span>
      </span>
    </button>
  </section>
);
