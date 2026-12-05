import React from 'react';

const defaults = [
  'Love God',
  'Love People',
  'Walking in Dominion',
  'Faith · Hope · Love',
  'In Christ Strength Alone',
  'Serve the World Together',
];

const Cross = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-current text-gold" aria-hidden="true">
    <path d="M10 2h4v6h6v4h-6v10h-4V12H4V8h6z" />
  </svg>
);

/** Endless ribbon of short phrases separated by small crosses. */
const ScriptureMarquee = ({ items = defaults, className = 'bg-crimson text-white', tilt = true }) => {
  const row = [...items, ...items];
  return (
    <div className={`relative overflow-hidden py-5 ${tilt ? '-rotate-1 scale-[1.02]' : ''} ${className}`}>
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <React.Fragment key={i}>
            <span className="whitespace-nowrap font-display text-3xl font-semibold italic sm:text-4xl">{t}</span>
            <Cross />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ScriptureMarquee;
