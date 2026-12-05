import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faLocationDot, faPhone, faArrowUp } from '@fortawesome/free-solid-svg-icons';
import crest from '../assets/img/WhatsApp_Image_2024-10-20_at_09.03.19_6578ea68-removebg-preview (1).png';
import { navLinks } from './Navbar';
import { Magnetic, Reveal } from './motion';

const socials = [
  { icon: faFacebookF, href: 'https://web.facebook.com/profile.php?id=61550690203513', label: 'Facebook' },
  { icon: faInstagram, href: '#', label: 'Instagram' },
  { icon: faXTwitter, href: '#', label: 'X (Twitter)' },
];

const Footer = () => (
  <footer className="grain relative overflow-hidden bg-ink text-cream">
    {/* glowing cross watermark */}
    <svg
      className="pointer-events-none absolute -right-24 top-10 h-[520px] w-[520px] text-white/[0.03]"
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="42" y="5" width="16" height="90" rx="2" />
      <rect x="18" y="28" width="64" height="16" rx="2" />
    </svg>

    <div className="container-x relative z-10 pb-10 pt-24">
      <Reveal>
        <h2 className="heading max-w-4xl text-5xl text-cream sm:text-7xl">
          Come as you are. <em className="text-gold">You belong here.</em>
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={crest} alt="" className="h-14 w-14 object-contain" />
            <div>
              <p className="font-display text-2xl font-bold">St. Stephen's</p>
              <p className="text-xs uppercase tracking-[0.25em] text-cream/50">Protestant Church</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">
            NAF Chaplaincy (Protestant). Serving the Nigerian Air Force community through pastoral care, sound Biblical
            teaching and fellowship.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <Magnetic key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-white/20 transition-colors hover:bg-crimson hover:ring-crimson"
                >
                  <FontAwesomeIcon icon={s.icon} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-gold">Explore</h3>
          <ul className="space-y-3">
            {[...navLinks, { to: '/boys', label: 'Boys Brigade' }, { to: '/retreat', label: 'Workers Retreat' }].map(
              (link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className="group inline-flex items-center gap-2 text-sm text-cream/70 hover:text-white">
                    <span className="h-px w-0 bg-crimson transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-gold">Visit</h3>
          <ul className="space-y-4 text-sm text-cream/70">
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faLocationDot} className="mt-1 text-crimson" />
              Nigerian Armed Forces Resettlement Centre (NAFRC), Oshodi, Lagos
            </li>
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faEnvelope} className="mt-1 text-crimson" />
              <a href="mailto:st.stephenprotestantchurch@gmail.com" className="break-all hover:text-white">
                st.stephenprotestantchurch@gmail.com
              </a>
            </li>
            <li className="flex gap-3">
              <FontAwesomeIcon icon={faPhone} className="mt-1 text-crimson" />
              <a href="tel:+2349016282357" className="hover:text-white">
                +234 901 628 2357
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-cream/40 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} St. Stephen's Protestant Church. All rights reserved.</p>
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ y: -4 }}
          className="flex items-center gap-2 uppercase tracking-[0.2em] hover:text-white"
        >
          Back to top <FontAwesomeIcon icon={faArrowUp} />
        </motion.button>
      </div>
    </div>
  </footer>
);

export default Footer;
