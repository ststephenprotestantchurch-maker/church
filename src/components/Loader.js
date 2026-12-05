import React from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/img/WhatsApp_Image_2024-10-20_at_09.03.19_6578ea68-removebg-preview (1).png';
import { ease } from './motion';

/** Full-screen intro: a glowing crest with light rays, then a curtain lift. */
const Loader = () => (
  <motion.div
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink"
    exit={{ y: '-100%', transition: { duration: 0.9, ease } }}
  >
    {/* rotating light rays */}
    <div
      className="absolute h-[140vmax] w-[140vmax] animate-spin-slow opacity-20"
      style={{
        background:
          'repeating-conic-gradient(from 0deg, rgba(201,162,75,0.55) 0deg 4deg, transparent 4deg 22deg)',
        maskImage: 'radial-gradient(circle, black 0%, transparent 55%)',
        WebkitMaskImage: 'radial-gradient(circle, black 0%, transparent 55%)',
      }}
    />
    <div className="absolute h-64 w-64 animate-glow rounded-full bg-gold/30 blur-3xl" />

    <motion.img
      src={logo}
      alt="St. Stephen's Protestant Church"
      className="relative h-28 w-28 object-contain drop-shadow-[0_0_25px_rgba(201,162,75,0.5)]"
      initial={{ scale: 0.6, opacity: 0, rotate: -10 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ duration: 1, ease }}
    />
    <motion.p
      className="relative mt-8 font-display text-2xl italic text-cream"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.8, ease }}
    >
      In Christ Strength Alone
    </motion.p>
    <div className="relative mt-6 h-px w-48 overflow-hidden bg-white/10">
      <motion.div
        className="h-full bg-gradient-to-r from-transparent via-gold to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  </motion.div>
);

export default Loader;
