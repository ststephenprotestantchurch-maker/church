import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import crest from '../assets/img/WhatsApp_Image_2024-10-20_at_09.03.19_6578ea68-removebg-preview (1).png';
import nafrc from '../assets/img/nafrc-removebg-preview.png';
import { ease } from './motion';

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About' },
  { to: '/ministry', label: 'Ministries' },
  { to: '/services', label: 'Events' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact-us', label: 'Contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoIndex, setLogoIndex] = useState(0);
  const { pathname } = useLocation();
  const logos = [crest, nafrc];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setLogoIndex((i) => (i + 1) % 2), 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const solid = scrolled || open;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, ease, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`transition-all duration-500 ${
          solid ? 'bg-cream/85 py-2 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.35)] backdrop-blur-xl' : 'bg-transparent py-5'
        }`}
      >
        <nav className="container-x flex items-center justify-between">
          <NavLink to="/" className="group flex items-center gap-3" aria-label="Home">
            <div className="relative h-12 w-12">
              <AnimatePresence initial={false}>
                <motion.img
                  key={logoIndex}
                  src={logos[logoIndex]}
                  alt=""
                  className="absolute inset-0 h-full w-full object-contain"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  transition={{ duration: 0.8, ease }}
                />
              </AnimatePresence>
            </div>
            <div className={`leading-tight transition-colors ${solid ? 'text-ink' : 'text-white'}`}>
              <p className="font-display text-lg font-bold sm:text-xl">St. Stephen's</p>
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.25em] opacity-70">Protestant Church</p>
            </div>
          </NavLink>

          {/* desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative block px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? solid
                          ? 'text-white'
                          : 'text-ink'
                        : solid
                        ? 'text-ink/70 hover:text-crimson'
                        : 'text-white/85 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className={`absolute inset-0 -z-0 rounded-full ${solid ? 'bg-crimson' : 'bg-white'}`}
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <NavLink to="/contact-us" className="btn btn-primary hidden !px-5 !py-2.5 lg:inline-flex">
            Plan a Visit
          </NavLink>

          {/* hamburger */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className={`block h-0.5 w-6 rounded ${solid ? 'bg-ink' : 'bg-white'}`}
                animate={
                  open
                    ? i === 0
                      ? { rotate: 45, y: 8 }
                      : i === 1
                      ? { opacity: 0, x: 10 }
                      : { rotate: -45, y: -8 }
                    : { rotate: 0, y: 0, opacity: 1, x: 0 }
                }
                transition={{ duration: 0.3 }}
              />
            ))}
          </button>
        </nav>
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 md:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.7, ease }}
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } } }}
              className="space-y-2"
            >
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.to}
                  variants={{ hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { ease } } }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `flex items-baseline gap-4 font-display text-5xl font-semibold ${isActive ? 'text-crimson' : 'text-cream'}`
                    }
                  >
                    <span className="font-sans text-xs text-gold">0{i + 1}</span>
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>
            <motion.p
              className="mt-12 text-sm text-cream/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.7 } }}
            >
              Sunday Worship · 8:00 & 9:00 AM
              <br />
              NAFRC, Oshodi, Lagos
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
