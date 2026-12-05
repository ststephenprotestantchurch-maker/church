import React, { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SplitText, ease } from './motion';

/** Inner-page hero: parallax image, word-by-word title, breadcrumb. */
const PageHero = ({ image, title, eyebrow, subtitle, crumb }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="grain relative flex h-[72vh] min-h-[480px] items-end overflow-hidden bg-ink">
      <motion.img
        src={image}
        alt=""
        style={{ y, scale }}
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4 }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />

      <motion.div style={{ opacity: fade }} className="container-x relative z-10 pb-16 sm:pb-20">
        <motion.nav
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease }}
          className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cream/60"
          aria-label="Breadcrumb"
        >
          <NavLink to="/" className="hover:text-white">
            Home
          </NavLink>
          <span className="text-crimson">/</span>
          <span className="text-cream">{crumb || title}</span>
        </motion.nav>
        {eyebrow && (
          <motion.p
            className="eyebrow mb-4 !text-gold"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease }}
          >
            {eyebrow}
          </motion.p>
        )}
        <SplitText
          as="h1"
          text={title}
          animateOnMount
          delay={0.45}
          className="heading max-w-4xl text-5xl text-cream sm:text-7xl lg:text-8xl"
        />
        {subtitle && (
          <motion.p
            className="mt-6 max-w-xl text-base text-cream/75 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8, ease }}
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
};

export default PageHero;
