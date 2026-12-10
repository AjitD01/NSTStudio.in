import React from 'react';
import { navigate } from '../state/router';
import { LandText } from './LandText';

export const AboutPage: React.FC = () => (
  <main className="page page--about">
    <div className="page__band" />
    <section className="about">
      <h1 className="heading-xl about__title land-heading" data-reveal>
        <LandText text="About Us" />
        <span className="red-dot land__dot">.</span>
      </h1>

      <div className="about__grid">
        <div className="about__col" data-reveal>
          <p className="about__lead">
            NST — Nikunj Storytelling Studio — is a creative studio built around one simple belief:{' '}
            <strong>Story First.</strong>
          </p>
          <p>
            We work across branding, film, animation, and creative storytelling — but the medium is
            never where we begin.
          </p>
          <p>We begin with a question.</p>
          <p className="about__pull">What is the story?</p>
        </div>

        <div className="about__col" data-reveal style={{ transitionDelay: '300ms' }}>
          <p>
            The reason a brand exists.
            <br />
            The thought behind an idea.
            <br />
            The memory that shaped a business.
            <br />
            The feeling people should carry with them.
          </p>
          <p>We uncover that story, give it direction, and then build the visual and verbal world around it.</p>
          <p className="about__pull">
            Because design can make something noticed.
            <br />
            <span className="red">But meaning is what makes it remembered.</span>
          </p>
          <p>NST exists to create work that is not only seen, but felt, understood, and remembered.</p>
        </div>
      </div>
    </section>

    <section className="about about--story">
      <h2 className="about__heading" data-reveal>
        The story behind NST<span className="red-dot">.</span>
      </h2>

      <div className="about__grid">
        <div className="about__col" data-reveal>
          <p className="about__kicker">निकुञ्ज · Nikunj</p>
          <p className="about__lead">Every story needs a place to begin.</p>
          <p>
            For us, that place is <strong>Nikunj</strong>.
          </p>
          <p>
            The word comes from Sanskrit, meaning a grove — a quiet, meaningful space where beauty,
            imagination, and connection can exist together.
          </p>
          <p>That idea became the foundation of NST.</p>
          <p>
            We see the studio as a creative space where ideas are not rushed into visuals. They are
            first understood, questioned, and shaped.
          </p>
          <p>
            Our inspiration comes from India’s rich tradition of storytelling — stories that have
            travelled through generations carrying emotion, imagination, wisdom, and meaning.
          </p>
        </div>

        <div className="about__col" data-reveal style={{ transitionDelay: '300ms' }}>
          <p>NST brings that spirit into the contemporary world.</p>
          <p>
            A brand can have a logo.
            <br />
            A film can have beautiful frames.
            <br />
            An animation can have movement.
          </p>
          <p>But behind all of them, there should be something worth telling.</p>
          <p>That is where NST begins.</p>
          <p className="about__pull">
            Nikunj Storytelling Studio.
            <br />
            A space for stories to take form.
          </p>
          <p className="about__pull">
            <span className="red">Story First. Always.</span>
          </p>
        </div>
      </div>
    </section>

    <section className="about about--founder">
      <h2 className="about__heading" data-reveal>
        A note from the founder<span className="red-dot">.</span>
      </h2>

      <div className="about__col about__letter" data-reveal>
        <p>I have always believed that the most interesting part of any creation is the story behind it.</p>
        <p>
          Before a brand becomes a logo, before an idea becomes a campaign, before a film becomes a
          frame — there is a reason it exists.
        </p>
        <p>NST was created to find that reason.</p>
        <p>
          I wanted to build a studio where we don’t rush to make things look good. Where we take the
          time to understand the thought, the people, the place, and the story behind an idea.
        </p>
        <p>
          Because when you understand the story, design becomes more than decoration.
          <br />
          It becomes a language.
        </p>
        <p>
          NST is my attempt to build that kind of creative space — one that is thoughtful, culturally
          rooted, curious, and always willing to look a little deeper.
        </p>
        <p>We may work with different mediums, different people, and different ideas.</p>
        <p>But the starting point remains the same.</p>
        <p className="about__pull">The story comes first.</p>
        <p className="about__sign">
          — <strong>Vidhi Debnath</strong>
          <br />
          Founder, NST Studio
        </p>
        <button className="connect-btn connect-btn--inline" onClick={() => navigate('home', 'contact-section')}>
          <span>Begin your Story</span>
          <svg className="connect-btn__arrow" viewBox="0 0 32 32" aria-hidden="true">
            <path className="connect-btn__shaft" d="M4 16h24" />
            <path d="M19 7l9 9-9 9" />
          </svg>
        </button>
      </div>
    </section>
  </main>
);
