import React from 'react';
import { Helmet } from 'react-helmet-async';
import heroImg from '../assets/img/retreat1.jpg';
import r0 from '../assets/img/retreat.jpg';
import r1 from '../assets/img/retreat1.jpg';
import r2 from '../assets/img/retreat2.jpg';
import r3 from '../assets/img/retreat3.jpg';
import PageHero from '../components/PageHero';
import Gallery from '../components/Gallery';
import { Reveal, SplitText } from '../components/motion';

const photos = [r0, r2, r1, r3];

const Retreats = () => (
  <div>
    <Helmet>
      <title>Church Workers Retreat | St. Stephen's Protestant Church</title>
      <meta
        name="description"
        content="The Church Workers Retreat at St. Stephen's Church: a time of renewal, learning, and spiritual growth for church workers and volunteers."
      />
      <link rel="canonical" href="https://st-stephensprotestantchurch.vercel.app/retreat" />
    </Helmet>

    <PageHero
      image={heroImg}
      eyebrow="Renewal"
      title="Church Workers Retreat."
      crumb="Workers Retreat"
      subtitle="A time of renewal, learning, and spiritual growth for those who serve."
    />

    <section className="py-28 sm:py-32">
      <div className="container-x">
        <div className="mb-14 grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">Gallery</p>
            </Reveal>
            <SplitText text="Equipped to serve." className="heading mt-5 text-5xl text-ink sm:text-6xl" />
          </div>
          <Reveal delay={0.15}>
            <p className="font-display text-2xl italic leading-snug text-ink-muted">
              “Come with me by yourselves to a quiet place and get some rest.”
              <span className="mt-2 block font-sans text-sm not-italic tracking-widest text-crimson">MARK 6:31</span>
            </p>
          </Reveal>
        </div>
        <Gallery images={photos} label="Workers retreat photo" />
      </div>
    </section>
  </div>
);

export default Retreats;
