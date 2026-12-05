import React from 'react';
import { Helmet } from 'react-helmet-async';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faQuoteLeft } from '@fortawesome/free-solid-svg-icons';
import heroImg from '../assets/img/pastoraltar.jpg';
import churchFront from '../assets/img/chuch1.jpg';
import congregation from '../assets/img/churchpics.jpg';
import chaplainPreaching from '../assets/img/ekuma.jpg';
import pastor1 from '../assets/img/ekuma1.jpg';
import pastor2 from '../assets/img/otowo.jpg';
import pastor3 from '../assets/img/venis.jpg';
import PageHero from '../components/PageHero';
import VisionTabs from '../components/VisionTabs';
import ScriptureMarquee from '../components/ScriptureMarquee';
import { CurtainImage, Reveal, SplitText, Stagger, StaggerItem, TiltCard } from '../components/motion';

const pillars = [
  { title: "Share God's love", text: 'Living out the gospel in word and deed, at home and on duty.' },
  { title: 'Foster spiritual growth', text: 'Sound Biblical teaching that grows faith and character.' },
  { title: 'Serve our community', text: 'Pastoral care for personnel, families and dependents.' },
  { title: 'Build strong relationships', text: 'A family of believers who walk together.' },
];

const chaplains = [
  { name: 'FG (Rev) E. E. Ekuma', role: 'Chaplain', image: pastor1, position: 'object-center' },
  { name: 'Gp Capt (Ven Dr) P. D. Otowo', role: 'Director, Chaplaincy Protestant', image: pastor2, position: 'object-top' },
  { name: 'Sqn Ldr (Ven) V. Enis', role: 'Deputy Director, Chaplaincy Protestant', image: pastor3, position: 'object-top' },
];

const About = () => (
  <div>
    <Helmet>
      <title>About Us | St. Stephen's Protestant Church</title>
      <meta
        name="description"
        content="Discover the mission, vision, and leadership of St. Stephen's Protestant Church. Learn about our chaplains, values, and commitment to serving the community."
      />
      <meta property="og:title" content="About Us | St. Stephen's Protestant Church" />
      <meta property="og:image" content={churchFront} />
      <link rel="canonical" href="https://st-stephensprotestantchurch.vercel.app/about-us" />
    </Helmet>

    <PageHero
      image={heroImg}
      eyebrow="Who we are"
      title="Faith, hope and love in action."
      crumb="About"
      subtitle="A vibrant community of believers dedicated to worship, fellowship, and service."
    />

    {/* intro */}
    <section className="py-28 sm:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="eyebrow">Our story</p>
          </Reveal>
          <SplitText text="A home for every believer." className="heading mt-5 text-5xl text-ink sm:text-6xl" />
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg leading-relaxed text-ink-muted">
              We are a vibrant community of believers dedicated to worship, fellowship, and service. Our mission is to
              share God's love, grow in faith, and make a positive impact in the world through compassionate outreach
              and meaningful connections.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Our church is a welcoming place where everyone can find support, inspiration, and a sense of belonging.
              Together, we strive to live out our faith and make a difference.
            </p>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <CurtainImage src={churchFront} alt="Church building" className="aspect-[3/4] rounded-[2rem]" />
          <CurtainImage
            src={congregation}
            alt="Congregation"
            color="bg-gold"
            delay={0.25}
            className="mt-16 aspect-[3/4] rounded-[2rem]"
          />
        </div>
      </div>

      <Stagger className="container-x mt-24 grid gap-px overflow-hidden rounded-[2rem] bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <StaggerItem key={p.title} className="group relative bg-cream p-8 transition-colors duration-500 hover:bg-ink">
            <p className="font-display text-5xl text-crimson/30 transition-colors group-hover:text-crimson">0{i + 1}</p>
            <h3 className="heading mt-4 text-2xl text-ink transition-colors group-hover:text-cream">{p.title}</h3>
            <p className="mt-3 text-sm text-ink-muted transition-colors group-hover:text-cream/70">{p.text}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>

    {/* vision & mission */}
    <section className="grain relative overflow-hidden bg-ink py-28 text-cream sm:py-36">
      <div className="container-x relative z-10">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow !text-gold">Vision & mission</p>
          </Reveal>
          <SplitText
            text="Building a faithful community through love, service, worship and fellowship."
            className="heading mt-5 text-4xl sm:text-5xl"
          />
        </div>
        <VisionTabs />
      </div>
    </section>

    {/* pastor's message */}
    <section className="py-28 sm:py-36">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <CurtainImage src={chaplainPreaching} alt="The Chaplain ministering" className="aspect-[4/3] rounded-[2rem] rounded-br-[8rem]" />
        <div>
          <Reveal>
            <p className="eyebrow">Pastor's message</p>
          </Reveal>
          <SplitText text="Walking in Dominion" className="heading mt-5 text-5xl text-ink sm:text-7xl" />
          <Reveal delay={0.15}>
            <p className="mt-5 font-display text-2xl italic text-crimson">Genesis 1:26–28 · Luke 10:19</p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="relative mt-8 rounded-[1.5rem] bg-white p-8 shadow-sm ring-1 ring-ink/5">
              <FontAwesomeIcon icon={faQuoteLeft} className="absolute -top-4 left-8 text-3xl text-crimson" />
              <p className="text-lg leading-relaxed text-ink-muted">
                Our mission is to serve the NAF Community through pastoral care, robust Biblical guidance, and to build
                the spiritual and moral resilience of personnel in order to fulfil Airpower tasks demanded by National
                Defence and security imperatives.
              </p>
              <p className="mt-6 font-bold text-ink">FG (Rev) E. E. Ekuma</p>
              <p className="text-sm text-ink-muted">Chaplain</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    <ScriptureMarquee className="bg-ink text-cream" />

    {/* chaplains */}
    <section className="bg-cream-deep py-28 sm:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">Leadership</p>
            </Reveal>
            <SplitText text="Meet our chaplains." className="heading mt-5 text-5xl text-ink sm:text-6xl" />
          </div>
          <Reveal>
            <NavLink to="/contact-us" className="btn btn-dark">
              Speak with a chaplain <FontAwesomeIcon icon={faArrowRight} />
            </NavLink>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3" gap={0.15}>
          {chaplains.map((c) => (
            <StaggerItem key={c.name}>
              <TiltCard className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-white">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className={`h-full w-full object-cover ${c.position} transition-transform duration-[1.2s] ease-out group-hover:scale-110`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-crimson/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className="pt-6 text-center">
                  <h3 className="heading text-2xl text-ink">{c.name}</h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.15em] text-crimson">{c.role}</p>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  </div>
);

export default About;
