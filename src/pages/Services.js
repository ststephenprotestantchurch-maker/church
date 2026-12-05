import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faHandsPraying } from '@fortawesome/free-solid-svg-icons';
import heroImg from '../assets/img/churchpics.jpg';
import children from '../assets/img/childrens.jpg';
import churchFront from '../assets/img/chuch1.jpg';
import church2 from '../assets/img/church2.jpg';
import youthConf from '../assets/img/ester.jpg';
import inspection from '../assets/img/churchp.jpg';
import vigil from '../assets/img/churchoil.jpg';
import baptism from '../assets/img/baptistsm.jpg';
import retreat from '../assets/img/retreat2.jpg';
import boys from '../assets/img/boysgibrade4.jpg';
import PageHero from '../components/PageHero';
import { Reveal, SplitText, Stagger, StaggerItem, TiltCard, ease } from '../components/motion';

const rotating = [
  { image: children, alt: 'Children at worship' },
  { image: churchFront, alt: 'The church building' },
  { image: church2, alt: 'Church service' },
];

const events = [
  {
    title: 'Christmas Service',
    date: 'December 25',
    end: () => new Date(new Date().getFullYear(), 11, 25, 23, 59),
    image: churchFront,
    alt: 'Christmas Service',
  },
  {
    title: 'DC-P National Youth Fellowship Conference',
    date: 'Aug 14 – 18, 2025',
    end: () => new Date(2025, 7, 18, 23, 59),
    image: youthConf,
    alt: 'DC-P National Youth Fellowship Conference',
  },
  {
    title: 'DC-P Inspection of Churches under ATC',
    date: 'Aug 21 – 25, 2025',
    end: () => new Date(2025, 7, 25, 23, 59),
    image: inspection,
    alt: 'DC-P Inspection of Churches under ATC',
  },
  {
    title: 'Church Night Vigil',
    date: 'Aug 29, 2025',
    end: () => new Date(2025, 7, 29, 23, 59),
    image: vigil,
    alt: 'Church Night Vigil',
  },
];

const highlights = [
  { title: 'Baptism', image: baptism, to: '/contact-us' },
  { title: 'Workers Retreat', image: retreat, to: '/retreat' },
  { title: 'Boys Brigade', image: boys, to: '/boys' },
];

function RotatingImages() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % rotating.length), 3500);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] rounded-br-[8rem] bg-ink">
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={rotating[index].image}
          alt={rotating[index].alt}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease }}
        />
      </AnimatePresence>
      <div className="absolute bottom-6 left-6 flex gap-2">
        {rotating.map((r, i) => (
          <button
            key={r.alt}
            onClick={() => setIndex(i)}
            aria-label={`Show image ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-10 bg-white' : 'w-4 bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
}

const Services = () => {
  const now = new Date();
  const withStatus = events.map((e) => ({ ...e, past: e.end() < now }));

  return (
    <div>
      <Helmet>
        <title>Events & Services | St. Stephen's Protestant Church</title>
        <meta
          name="description"
          content="Explore St. Stephen's Church services, upcoming events, and community support programmes. Join us online or in person."
        />
        <link rel="canonical" href="https://st-stephensprotestantchurch.vercel.app/services" />
      </Helmet>

      <PageHero
        image={heroImg}
        eyebrow="Gather with us"
        title="Special events & services."
        crumb="Events"
        subtitle="Moments of worship, fellowship and renewal throughout the church year."
      />

      {/* help */}
      <section className="py-28 sm:py-36">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.4fr_1fr]">
          <Reveal from="right">
            <RotatingImages />
          </Reveal>
          <div>
            <Reveal>
              <span className="flex h-16 w-16 animate-float items-center justify-center rounded-2xl bg-crimson text-2xl text-white shadow-lg shadow-crimson/30">
                <FontAwesomeIcon icon={faHandsPraying} />
              </span>
            </Reveal>
            <SplitText text="We're here to help." className="heading mt-8 text-5xl text-ink sm:text-6xl" />
            <Reveal delay={0.15}>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">
                Need prayer, counsel or support? Our chaplains and ministry teams are here with guidance and care.
                Reach out to us anytime.
              </p>
              <NavLink to="/contact-us" className="btn btn-primary mt-8">
                Contact us <FontAwesomeIcon icon={faArrowRight} />
              </NavLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* events list */}
      <section className="grain relative overflow-hidden bg-ink py-28 text-cream sm:py-36">
        <div className="container-x relative z-10">
          <Reveal>
            <p className="eyebrow !text-gold">Calendar</p>
          </Reveal>
          <SplitText text="Events at St. Stephen's." className="heading mt-5 text-5xl sm:text-7xl" />

          <div className="mt-16 border-t border-white/10">
            {withStatus.map((e, i) => (
              <motion.article
                key={e.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: i * 0.08, ease }}
                className="group relative grid items-center gap-6 border-b border-white/10 py-8 sm:grid-cols-[120px_1fr_auto] sm:gap-10"
              >
                {/* hover fill */}
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-crimson transition-transform duration-500 ease-out group-hover:scale-y-100" />
                <div className="relative h-28 w-full overflow-hidden rounded-xl sm:h-24 sm:w-[120px]">
                  <img
                    src={e.image}
                    alt={e.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="relative sm:px-0">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold transition-colors group-hover:text-white/80">
                    {e.date}
                  </p>
                  <h3 className="heading mt-2 text-3xl sm:text-4xl">{e.title}</h3>
                </div>
                <span
                  className={`relative w-fit rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${
                    e.past ? 'bg-white/10 text-cream/60' : 'bg-gold text-ink'
                  }`}
                >
                  {e.past ? 'Past' : 'Upcoming'}
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* highlights */}
      <section className="py-28 sm:py-36">
        <div className="container-x">
          <div className="text-center">
            <Reveal>
              <p className="eyebrow">Moments</p>
            </Reveal>
            <SplitText text="Life in our church family." className="heading mt-5 text-5xl text-ink sm:text-6xl" />
          </div>
          <Stagger className="mt-16 grid gap-6 md:grid-cols-3">
            {highlights.map((h) => (
              <StaggerItem key={h.title}>
                <TiltCard>
                  <NavLink to={h.to} className="group relative block aspect-[3/4] overflow-hidden rounded-[2rem]">
                    <img
                      src={h.image}
                      alt={h.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-7 text-cream">
                      <h3 className="heading text-3xl">{h.title}</h3>
                      <span className="flex h-11 w-11 -rotate-45 items-center justify-center rounded-full bg-white text-ink transition-all duration-500 group-hover:rotate-0 group-hover:bg-crimson group-hover:text-white">
                        <FontAwesomeIcon icon={faArrowRight} />
                      </span>
                    </div>
                  </NavLink>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  );
};

export default Services;
