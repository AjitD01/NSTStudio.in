import React, { useState } from 'react';
import { LandText } from './LandText';

interface Offer {
  title: string;
  tagline: string;
  description: string;
  steps: string[];
  image: string;
}

const OFFERS: Offer[] = [
  {
    title: 'Complete Branding',
    tagline: 'Build the brand before you build the noise.',
    description: 'We shape your story into a clear identity people can recognise, trust, and remember.',
    steps: ['Strategy', 'Positioning', 'Naming', 'Logo', 'Visual Identity', 'Brand Guidelines'],
    image: '/brand/p57_0.jpg',
  },
  {
    title: 'Packaging',
    tagline: 'Let your product tell its story before it is opened.',
    description:
      'We turn brand stories into packaging that attracts attention, communicates value, and stays memorable.',
    steps: ['Packaging Strategy', 'Concept', 'Packaging Design', 'Label Design', 'Product Visuals', 'Print Artwork'],
    image: '/brand/p61_0.png',
  },
  {
    title: 'Campaigns',
    tagline: 'Turn your story into a bigger conversation.',
    description:
      'We transform ideas into campaigns that capture attention and give your brand something meaningful to say.',
    steps: ['Campaign Strategy', 'Big Idea', 'Creative Direction', 'Film', 'Social', 'Digital Ads', 'Outdoor'],
    image: '/brand/p45_0.jpg',
  },
  {
    title: 'Content & Advertising',
    tagline: 'Make the right people stop and notice.',
    description:
      'We create everyday communication that keeps your brand relevant, consistent, and connected to its audience.',
    steps: ['Content Strategy', 'Social Media', 'Reels', 'Static Creatives', 'Paid Ads', 'Promotional Content'],
    image: '/brand/p47_0.jpg',
  },
  {
    title: 'Website Design & Development',
    tagline: 'Build a digital experience that brings your brand to life.',
    description:
      'We create websites that combine thoughtful design, clear communication, and seamless functionality to turn visitors into customers.',
    steps: ['Website Strategy', 'UI/UX Design', 'Website Design', 'Website Development', 'E-commerce', 'SEO & Optimisation'],
    image: '/brand/p32_0.jpg',
  },
];

export const WhatWeOfferSection: React.FC = () => {
  const [active, setActive] = useState(0);
  const offer = OFFERS[active];

  return (
    <section id="what-we-offer" className="offer">
      <div className="offer__head">
        <h2 className="offer__title land-heading" data-reveal>
          <LandText text="What we offer." />
        </h2>
        <p className="offer__intro" data-reveal>
          We specialize in creating bold, meaningful
          <br />
          digital experiences that set brands apart.
        </p>
      </div>

      <div className="offer__body" data-reveal>
        <ol className="offer__list">
          {OFFERS.map((item, i) => (
            <li key={item.title}>
              <button
                className={`offer__row ${i === active ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-pressed={i === active}
              >
                <span className="offer__num">0{i + 1}</span>
                <span className="offer__name">{item.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="offer__card">
          <div key={offer.title} className="offer__detail">
            <h3 className="offer__tagline">{offer.tagline}</h3>
            <p className="offer__desc">{offer.description}</p>
            <ol className="offer__steps" aria-label={`${offer.title} process`}>
              {offer.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="offer__media">
          <img key={offer.image} src={offer.image} alt={offer.title} decoding="async" />
        </div>
      </div>
    </section>
  );
};
