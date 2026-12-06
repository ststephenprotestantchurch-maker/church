import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faCalendarDays,
  faCheck,
  faCopy,
  faHandHoldingHeart,
  faLocationDot,
  faPlay,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import churchVideo from '../assets/video/church.mp4';
import churchFront from '../assets/img/chuch1.jpg';
import altar from '../assets/img/altar2.jpg';
import sanctuary from '../assets/img/churh3.jpg';
import preacher from '../assets/img/contacts.png';
import youth from '../assets/img/youthf.jpg';
import children from '../assets/img/childrens.jpg';
import sundaySchool from '../assets/img/insidechrch.jpg';
import choir from '../assets/img/choirs.jpg';
import women from '../assets/img/womens.jpg';
import men from '../assets/img/menfellowship.jpg';
import ushers from '../assets/img/ushers.jpg';
import boys from '../assets/img/boysgibrade.jpg';
import clergy from '../assets/img/IMG_7459.JPG';
import ScriptureMarquee from '../components/ScriptureMarquee';
import { NEXT_EVENT_QUERY, formatEventDate, formatTime, imageUrl, useSanity } from '../lib/sanity';
import { fallbackNextEvent } from '../lib/fallbackContent';
import {
  CurtainImage,
  Magnetic,
  ParallaxImage,
  Reveal,
  SplitText,
  Stagger,
  StaggerItem,
  TiltCard,
  ease,
} from '../components/motion';

/* ----------------------------- data ----------------------------- */

const values = ["Share God's love", 'Foster spiritual growth', 'Serve our community', 'Build strong relationships'];

const worship = [
  { title: "Children's Worship", desc: 'Fun, faith-filled worship for kids ages 4–12.', image: children },
  { title: 'Sunday School', desc: 'Learning and worship for all ages.', image: sundaySchool },
  { title: 'Church Service', desc: "Faith-filled praise, worship and studying God's word.", image: preacher },
  { title: 'Youth Worship', desc: 'Engaging teens in faith, fellowship, and growth.', image: youth },
];

const ministries = [
  { title: "Children's Ministry", image: children, to: '/ministry' },
  { title: 'Youth Fellowship', image: youth, to: '/ministry' },
  { title: 'Choir', image: choir, to: '/ministry' },
  { title: "Women's Guild", image: women, to: '/ministry' },
  { title: "Men's Fellowship", image: men, to: '/ministry' },
  { title: 'Ushers', image: ushers, to: '/ministry' },
  { title: 'Boys Brigade', image: boys, to: '/boys' },
];

const banks = [
  { name: 'First Bank', url: 'https://play.google.com/store/apps/details?id=com.firstbank.firstmobile' },
  { name: 'UBA', url: 'https://play.google.com/store/apps/details?id=com.uba.vericash' },
  { name: 'Zenith Bank', url: 'https://play.google.com/store/apps/details?id=com.zenithBank.eazymoney' },
];

const ACCOUNT_NUMBER = '3031412875';

/* --------------------------- sections --------------------------- */

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="grain relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      <motion.video
        src={churchVideo}
        poster={churchFront}
        autoPlay
        loop
        muted
        playsInline
        style={{ scale }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
      {/* warm light bloom */}
      <div className="absolute left-1/2 top-1/3 h-[50vmax] w-[50vmax] -translate-x-1/2 animate-glow rounded-full bg-gold/10 blur-[120px]" />

      <motion.div style={{ y: textY, opacity }} className="container-x relative z-10 flex h-full flex-col justify-center pt-20">
        <motion.p
          className="eyebrow !text-gold"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
        >
          Welcome to St. Stephen's
        </motion.p>
        <SplitText
          as="h1"
          animateOnMount
          delay={0.4}
          stagger={0.08}
          text="Loving God, loving others & serving the world."
          className="heading mt-6 max-w-5xl text-[2.9rem] text-cream sm:text-7xl lg:text-[6.5rem]"
        />
        <motion.p
          className="mt-8 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease }}
        >
          Experience God's love and grace in a welcoming community where faith grows, hope thrives, and everyone is
          cherished.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease }}
        >
          <Magnetic>
            <a href="#worship" className="btn btn-primary">
              Join us in person <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#give" className="btn btn-light">
              Give online <FontAwesomeIcon icon={faHandHoldingHeart} />
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* floating service-time card */}
      <motion.div
        className="absolute bottom-10 right-5 z-10 hidden rounded-2xl bg-white/10 p-6 text-cream ring-1 ring-white/20 backdrop-blur-xl sm:right-8 md:block"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.6, ease }}
      >
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-gold">Sunday Worship</p>
        <p className="mt-2 font-display text-4xl font-semibold">8:00 & 9:00 AM</p>
        <p className="mt-1 flex items-center gap-2 text-sm text-cream/70">
          <FontAwesomeIcon icon={faLocationDot} className="text-crimson" /> NAFRC, Oshodi
        </p>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#welcome"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-cream/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        Scroll
        <span className="relative h-14 w-px overflow-hidden bg-white/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-gold"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  );
}

function RotatingBadge() {
  const text = "ST. STEPHEN'S • PROTESTANT CHURCH • NAF CHAPLAINCY • ";
  return (
    <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-crimson text-white shadow-2xl sm:h-44 sm:w-44">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current text-[13px] font-bold tracking-[0.2em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="h-10 w-10 fill-current text-gold" aria-hidden="true">
        <path d="M10 2h4v6h6v4h-6v10h-4V12H4V8h6z" />
      </svg>
    </div>
  );
}

function Welcome() {
  return (
    <section id="welcome" className="relative overflow-hidden py-28 sm:py-36">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div className="relative">
          <CurtainImage src={churchFront} alt="St. Stephen's Protestant Church building" className="aspect-[4/5] w-[82%] rounded-[2rem]" />
          <div className="absolute -bottom-10 right-0 w-[48%] rounded-[2.4rem] bg-cream p-2">
            <CurtainImage
              src={altar}
              alt="The altar"
              color="bg-gold"
              delay={0.35}
              className="aspect-square rounded-[2rem]"
            />
          </div>
          <div className="absolute -left-4 top-8 sm:-left-8">
            <RotatingBadge />
          </div>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow">About us</p>
          </Reveal>
          <SplitText
            text="Faith, hope and love in action every day."
            className="heading mt-5 text-5xl text-ink sm:text-6xl"
          />
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg leading-relaxed text-ink-muted">
              We are a vibrant community of believers dedicated to worship, fellowship, and service. Our mission is to
              share God's love, grow in faith, and make a positive impact in the world through compassionate outreach
              and meaningful connections.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Our church is a welcoming place where everyone can find support, inspiration, and a sense of belonging.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-3 sm:grid-cols-2" gap={0.1}>
            {values.map((v) => (
              <StaggerItem
                key={v}
                className="group flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-ink/5 transition-shadow hover:shadow-lg"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-crimson/10 text-crimson transition-colors group-hover:bg-crimson group-hover:text-white">
                  <FontAwesomeIcon icon={faCheck} className="text-xs" />
                </span>
                <span className="font-semibold">{v}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.3}>
            <NavLink to="/about-us" className="btn btn-dark mt-10">
              Read more about us <FontAwesomeIcon icon={faArrowRight} />
            </NavLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Worship() {
  return (
    <section id="worship" className="grain relative overflow-hidden bg-ink py-28 text-cream sm:py-36">
      <div className="container-x relative z-10">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow !text-gold">Worship with us</p>
            </Reveal>
            <SplitText text="Join us this Sunday." className="heading mt-5 text-5xl sm:text-7xl" />
          </div>
          <Reveal delay={0.2} className="flex items-center gap-6">
            {['8:00', '9:00'].map((t) => (
              <div key={t} className="text-center">
                <p className="font-display text-6xl font-semibold text-crimson sm:text-7xl">{t}</p>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-cream/50">AM</p>
              </div>
            ))}
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {worship.map((w, i) => (
            <StaggerItem key={w.title}>
              <TiltCard className="group relative h-[420px] overflow-hidden rounded-[1.75rem]">
                <img
                  src={w.image}
                  alt={w.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent transition-opacity duration-500 group-hover:from-crimson-deep" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-display text-sm italic text-gold">0{i + 1}</p>
                  <h3 className="heading mt-1 text-3xl">{w.title}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm text-cream/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {w.desc}
                  </p>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal>
            <p className="eyebrow">Our mission</p>
          </Reveal>
          <SplitText text="Walking in Dominion" className="heading mt-5 text-6xl text-ink sm:text-8xl" />
          <Reveal delay={0.15}>
            <p className="mt-6 font-display text-2xl italic text-crimson">Genesis 1:26–28 · Luke 10:19</p>
          </Reveal>
          <Reveal delay={0.25}>
            <blockquote className="mt-8 border-l-2 border-crimson pl-6 text-lg leading-relaxed text-ink-muted">
              Our mission is to serve the NAF Community through pastoral care, robust Biblical guidance, and to build the
              spiritual and moral resilience of personnel in order to fulfil Airpower tasks demanded by National Defence
              and security imperatives.
            </blockquote>
          </Reveal>
          <Reveal delay={0.35}>
            <NavLink to="/contact-us" className="btn btn-primary mt-10">
              Get in touch <FontAwesomeIcon icon={faArrowRight} />
            </NavLink>
          </Reveal>
        </div>
        <ParallaxImage src={sanctuary} alt="Inside the sanctuary" className="aspect-[4/5] rounded-t-full" strength={60} />
      </div>
    </section>
  );
}

/** Pinned section whose cards slide horizontally as you scroll down. */
function MinistriesRail() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={sectionRef} style={{ height: `calc(100vh + ${distance}px)` }} className="relative bg-crimson">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="container-x mb-10 flex items-end justify-between gap-6 text-white">
          <div>
            <p className="eyebrow !text-white/80">Church groups</p>
            <h2 className="heading mt-4 max-w-2xl text-4xl sm:text-6xl">
              Serving the world <em className="text-ink">together.</em>
            </h2>
          </div>
          <NavLink to="/ministry" className="btn btn-dark hidden shrink-0 sm:inline-flex">
            All ministries <FontAwesomeIcon icon={faArrowRight} />
          </NavLink>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 pl-5 pr-[10vw] sm:pl-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {ministries.map((m, i) => (
            <NavLink
              key={m.title}
              to={m.to}
              className="group relative h-[52vh] w-[72vw] shrink-0 overflow-hidden rounded-[2rem] bg-ink sm:w-[42vw] lg:w-[28vw]"
            >
              <img
                src={m.image}
                alt={m.title}
                loading="lazy"
                className="h-full w-full object-cover opacity-90 transition-all duration-[1.2s] ease-out group-hover:scale-110 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-cream">
                <div>
                  <p className="text-xs font-bold tracking-[0.3em] text-gold">0{i + 1}</p>
                  <h3 className="heading mt-1 text-3xl">{m.title}</h3>
                </div>
                <span className="flex h-12 w-12 -rotate-45 items-center justify-center rounded-full bg-white text-ink transition-all duration-500 group-hover:rotate-0 group-hover:bg-crimson group-hover:text-white">
                  <FontAwesomeIcon icon={faArrowRight} />
                </span>
              </div>
            </NavLink>
          ))}
        </motion.div>

        <div className="container-x mt-10">
          <div className="h-px w-full bg-white/20">
            <motion.div style={{ width: progress }} className="h-px bg-white" />
          </div>
        </div>
      </div>
    </section>
  );
}

function OnlineService() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="relative py-28 sm:py-36">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow">Online service</p>
          </Reveal>
          <SplitText text="Worship with us, wherever you are." className="heading mt-5 text-5xl text-ink sm:text-6xl" />
        </div>
        <Reveal delay={0.2} className="mt-14">
          <div className="relative mx-auto aspect-video max-w-5xl overflow-hidden rounded-[2rem] bg-ink shadow-[0_40px_100px_-30px_rgba(20,16,14,0.6)]">
            {playing ? (
              <iframe
                src="https://www.youtube.com/embed/Xg9CJoD3eYE?autoplay=1"
                title="St. Stephen's online service"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            ) : (
              <button onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label="Play online service">
                <img src={clergy} alt="" className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-crimson text-2xl text-white">
                    <span className="absolute inset-0 animate-ping rounded-full bg-crimson/60" />
                    <FontAwesomeIcon icon={faPlay} className="relative ml-1" />
                  </span>
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function UpcomingEvent() {
  const { data: event, loading } = useSanity(NEXT_EVENT_QUERY, {}, fallbackNextEvent);
  const t = useCountdown(event ? new Date(event.start).getTime() : 0);
  if (loading || !event) return null; // no upcoming event: hide the section

  const units = [
    ['Days', t.days],
    ['Hours', t.hours],
    ['Mins', t.minutes],
    ['Secs', t.seconds],
  ];
  const start = new Date(event.start);
  const started = start <= new Date();

  return (
    <section className="relative overflow-hidden bg-cream-deep py-28 sm:py-36">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <CurtainImage
          src={imageUrl(event.image, 1400) || churchFront}
          alt={event.title}
          className="aspect-[5/4] rounded-[2rem]"
        />
        <div>
          <Reveal>
            <p className="eyebrow">{started ? 'Happening now' : 'Upcoming event'}</p>
          </Reveal>
          <SplitText key={event._id} text={event.title} className="heading mt-5 text-6xl text-ink sm:text-7xl" />
          <Reveal delay={0.15}>
            <div className="mt-8 space-y-3 text-ink-muted">
              <p className="flex items-center gap-3">
                <FontAwesomeIcon icon={faCalendarDays} className="text-crimson" />
                {event.end
                  ? formatEventDate(event.start, event.end)
                  : `${start.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · ${formatTime(event.start)}`}
              </p>
              <p className="flex items-center gap-3">
                <FontAwesomeIcon icon={faLocationDot} className="text-crimson" />
                {event.location || "St. Stephen's Protestant Church, NAFRC Oshodi"}
              </p>
            </div>
            {event.description && <p className="mt-6 font-display text-2xl italic text-ink">{event.description}</p>}
          </Reveal>
          {!started && (
            <Stagger className="mt-10 grid grid-cols-4 gap-3" gap={0.08}>
              {units.map(([label, value]) => (
                <StaggerItem key={label} className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-ink/5">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={value}
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 20, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="font-display text-4xl font-semibold text-crimson sm:text-5xl"
                    >
                      {String(value).padStart(2, '0')}
                    </motion.p>
                  </AnimatePresence>
                  <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink-muted">{label}</p>
                </StaggerItem>
              ))}
            </Stagger>
          )}
          <Reveal delay={0.2}>
            <NavLink to="/services" className="btn btn-dark mt-10">
              All events <FontAwesomeIcon icon={faArrowRight} />
            </NavLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Give() {
  const [copied, setCopied] = useState(false);
  const [showBanks, setShowBanks] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ACCOUNT_NUMBER);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the number is still visible on screen */
    }
  };

  return (
    <section id="give" className="grain relative overflow-hidden bg-ink py-28 text-cream sm:py-36">
      <ParallaxImage src={altar} alt="" className="!absolute inset-0 opacity-25" strength={120} />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />

      <div className="container-x relative z-10 grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="eyebrow !text-gold">Give</p>
          </Reveal>
          <SplitText text="Support our mission." className="heading mt-5 text-5xl sm:text-7xl" />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-cream/70">
              Your generous support enables us to continue spreading God's love and serving our community.
            </p>
            <p className="mt-6 font-display text-xl italic text-gold">
              “God loves a cheerful giver.” — 2 Corinthians 9:7
            </p>
          </Reveal>
        </div>

        <Reveal from="left" delay={0.2}>
          <TiltCard max={5} className="rounded-[2rem] bg-white/[0.06] p-8 ring-1 ring-white/15 backdrop-blur-xl sm:p-10">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Account details</p>
              <FontAwesomeIcon icon={faHandHoldingHeart} className="text-2xl text-crimson" />
            </div>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-xs uppercase tracking-widest text-cream/50">Bank</dt>
                <dd className="mt-1 text-xl font-semibold">First Bank</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-cream/50">Account name</dt>
                <dd className="mt-1 text-xl font-semibold">St Stephen's Military Church</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-cream/50">Account number</dt>
                <dd className="mt-1 flex items-center justify-between gap-4">
                  <span className="font-display text-4xl font-semibold tracking-wider sm:text-5xl">{ACCOUNT_NUMBER}</span>
                  <button
                    onClick={copy}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition hover:bg-crimson"
                    aria-label="Copy account number"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? 'done' : 'copy'}
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 90 }}
                      >
                        <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
                      </motion.span>
                    </AnimatePresence>
                  </button>
                </dd>
              </div>
            </dl>
            <button onClick={() => setShowBanks(true)} className="btn btn-primary mt-10 w-full">
              Open my bank app <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </TiltCard>
        </Reveal>
      </div>

      <AnimatePresence>
        {showBanks && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/80 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowBanks(false)}
          >
            <motion.div
              className="relative w-full max-w-sm rounded-[2rem] bg-cream p-8 text-ink"
              initial={{ scale: 0.85, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <button
                onClick={() => setShowBanks(false)}
                className="absolute right-5 top-5 text-ink-muted transition hover:rotate-90 hover:text-crimson"
                aria-label="Close"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
              <h3 className="heading text-3xl">Select your bank</h3>
              <div className="mt-6 space-y-3">
                {banks.map((b, i) => (
                  <motion.a
                    key={b.name}
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: 0.1 + i * 0.08 } }}
                    className="group flex items-center justify-between rounded-xl bg-white px-5 py-4 font-semibold ring-1 ring-ink/10 transition hover:bg-crimson hover:text-white"
                  >
                    {b.name}
                    <FontAwesomeIcon icon={faArrowRight} className="transition-transform group-hover:translate-x-1" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ----------------------------- page ----------------------------- */

const Home = () => (
  <>
    <Helmet>
      <title>St. Stephen's Protestant Church | Official Website</title>
      <meta name="description" content="Come and worship with us as we preach the gospel. Sunday services at 8:00 & 9:00 AM, NAFRC Oshodi, Lagos." />
      <meta name="keywords" content="church, gospel, thanksgiving, prayer, worship, Sunday service, NAF chaplaincy, Oshodi" />
      <link rel="canonical" href="https://st-stephensprotestantchurch.vercel.app/" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://st-stephensprotestantchurch.vercel.app/" />
      <meta property="og:title" content="St. Stephen's Protestant Church | Official Website" />
      <meta property="og:description" content="Come and worship with us as we preach the gospel." />
      <meta property="og:image" content={churchFront} />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>

    <Hero />
    <ScriptureMarquee />
    <Welcome />
    <Worship />
    <Mission />
    <MinistriesRail />
    <OnlineService />
    <UpcomingEvent />
    <Give />
  </>
);

export default Home;
