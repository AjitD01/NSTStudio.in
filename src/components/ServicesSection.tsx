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
      <span className="sr-only">Branding on your budget. Limited time offer. Contact us.</span>
      <span className="offer-banner__ticker" aria-hidden="true">
        <Ticker />
        <Ticker />
      </span>
      {/* Satoshi, placed in the artboard's own 1406 x 804 units. The red block stops just short of
          the tips of b, d (top) and g (bottom), so those letters open into the white. */}
      <svg className="offer-banner__art offer-banner__words" viewBox="0 0 1406 804" aria-hidden="true">
        <text x="63" y="403" fontSize="112.8" fontWeight="300">Branding</text>
        <text x="75" y="471" fontSize="75.5" fontWeight="300" fontStyle="italic">on your</text>
        <rect x="48" y="491" width="693" height="198" fill="#ea3e33" />
        <text x="59" y="642" fontSize="206.4" fontWeight="500" fill="#fff">budget</text>
      </svg>
    </button>
  </section>
);
