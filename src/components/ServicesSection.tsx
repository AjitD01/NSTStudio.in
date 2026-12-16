import React from 'react';
import { LandText } from './LandText';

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
    <div className="offer-banner" data-reveal>
      {/* the studio's turning reel; the words on top follow its artboard */}
      <video
        className="offer-banner__video"
        src="/proto/service-reel.mp4"
        poster="/proto/service-reel.jpg"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <p className="sr-only">Limited time offer</p>
      <div className="offer-banner__ticker" aria-hidden="true">
        <Ticker />
        <Ticker />
      </div>
      <p className="offer-banner__words">
        <span className="offer-banner__brand">Branding</span>{' '}
        <em className="offer-banner__on">on your</em>{' '}
        <span className="offer-banner__budget">budget</span>
      </p>
    </div>
  </section>
);
