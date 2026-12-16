import React, { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { FilmReel } from './FilmReel';

/**
 * Two statements take turns, over and over, from the moment the section comes into view.
 * The film reels turn along with the text.
 */
export const StudioStatement: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>(0.45);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    if (!inView) return undefined;
    const t = setTimeout(() => setResolved((v) => !v), resolved ? 3500 : 2600);
    return () => clearTimeout(t);
  }, [inView, resolved]);

  return (
    <section ref={ref} className={`statement ${inView ? 'is-visible' : ''} ${resolved ? 'is-resolved' : ''}`}>
      <FilmReel variant="a" className="statement__reel statement__reel--a" />
      <FilmReel variant="b" className="statement__reel statement__reel--b" />
      <span className="cross cross--s1" aria-hidden="true" />
      <span className="cross cross--s2" aria-hidden="true" />
      <span className="cross cross--s3" aria-hidden="true" />

      <p className="statement__text statement__text--first" aria-hidden={resolved}>
        NST is a Creative Studio
        <br />
        shaping Your Brand Story
        <br />
        and Daring ideas
      </p>
      <p className="statement__text statement__text--final" aria-hidden={!resolved}>
        NST is a <strong>Creative Studio</strong>,
        <br />
        Trusted By Brands who
        <br />
        aren’t Afraid to <strong>Standout.</strong>
      </p>
    </section>
  );
};
