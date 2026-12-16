import React from 'react';

interface FilmReelProps {
  /** 'a' has its speech tail bottom right, 'b' top left */
  variant: 'a' | 'b';
  className?: string;
}

const RING = 100.6;
const HOLE = 42.7;
const REELS = {
  a: { hub: [190.6, 187.1], start: -90 },
  b: { hub: [191.2, 223.5], start: 90 },
} as const;

/**
 * NST's film reel speech bubble. The bubble stays still and only its film holes turn,
 * as in the studio's own cover video.
 */
export const FilmReel: React.FC<FilmReelProps> = ({ variant, className = '' }) => {
  const { hub: [x, y], start } = REELS[variant];
  return (
    <div className={`reel ${className}`} aria-hidden="true">
      <img src={`/proto/reel-${variant}.svg`} width="382" height="410" alt="" />
      <svg className="reel__holes" viewBox="0 0 382 410">
        <g className="reel__spin" style={{ transformOrigin: `${x}px ${y}px` }}>
          {[0, 1, 2, 3, 4].map((i) => {
            const angle = ((start + i * 72) * Math.PI) / 180;
            return <circle key={i} cx={x + RING * Math.cos(angle)} cy={y + RING * Math.sin(angle)} r={HOLE} />;
          })}
        </g>
        <circle cx={x} cy={y} r="15.8" />
      </svg>
    </div>
  );
};
