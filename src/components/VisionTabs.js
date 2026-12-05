import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import church from '../assets/img/church2.jpg';
import altar from '../assets/img/altar2.jpg';
import sanctuary from '../assets/img/churh3.jpg';
import clergy from '../assets/img/IMG_7390.JPG';
import { ease } from './motion';

const tabs = [
  {
    label: 'Our Vision',
    content:
      "To create an atmosphere where believers can discover and nurture their potentials in accordance with God's purpose for their lives.",
    verse: 'Colossians 1:10',
    img: church,
  },
  {
    label: 'Our Mission',
    content:
      'To serve the NAF Community through pastoral care, robust Biblical guidance, and build the spiritual and moral resilience of personnel to fulfil Airpower tasks demanded by National Defence and security imperatives.',
    img: altar,
  },
  {
    label: 'Command Philosophy',
    content:
      'To develop the spiritual, moral, and ethical component of NAF personnel to effectively meet the Airpower demands of National Security in all operational environments.',
    img: sanctuary,
  },
  {
    label: 'Key Enablers',
    list: [
      'Provide sustainable pastoral care, moral, and ethical guidance for enhanced NAF operations.',
      'Create an enabling environment for mutual respect and harmonious co-existence between personnel and their dependents irrespective of faith differences.',
      'Prioritise sound Biblical teaching and qualitative worship atmospheres as well as enhanced spiritual and material welfare.',
    ],
    img: clergy,
  },
];

const VisionTabs = () => {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <div>
      <div className="mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full bg-white/5 p-1.5 ring-1 ring-white/10">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            onClick={() => setActive(i)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              active === i ? 'text-white' : 'text-cream/60 hover:text-cream'
            }`}
            aria-pressed={active === i}
          >
            {active === i && (
              <motion.span
                layoutId="vision-pill"
                className="absolute inset-0 rounded-full bg-crimson"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={tab.img + active}
              src={tab.img}
              alt={tab.label}
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ clipPath: 'inset(0 0 0 100%)', scale: 1.2 }}
              animate={{ clipPath: 'inset(0 0 0 0%)', scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease }}
            />
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease }}
            className="text-left"
          >
            <p className="font-display text-8xl leading-none text-crimson/40">0{active + 1}</p>
            <h3 className="heading mt-2 text-4xl text-cream sm:text-5xl">{tab.label}</h3>
            {tab.content && <p className="mt-6 text-lg leading-relaxed text-cream/75">{tab.content}</p>}
            {tab.list && (
              <ul className="mt-6 space-y-4">
                {tab.list.map((li, i) => (
                  <motion.li
                    key={li}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.1, ease }}
                    className="flex gap-4 text-cream/75"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                    {li}
                  </motion.li>
                ))}
              </ul>
            )}
            {tab.verse && <p className="mt-6 font-display text-xl italic text-gold">— {tab.verse}</p>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default VisionTabs;
