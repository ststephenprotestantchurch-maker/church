import React from 'react';
import { Helmet } from 'react-helmet-async';
import heroImg from '../assets/img/boysgibrade3.jpg';
import b0 from '../assets/img/boysgibrade.jpg';
import b1 from '../assets/img/boysgibrade1.jpg';
import b2 from '../assets/img/boysgibrade2.jpg';
import b3 from '../assets/img/boysgibrade3.jpg';
import b4 from '../assets/img/boysgibrade4.jpg';
import b5 from '../assets/img/boysgibrade5.jpg';
import b6 from '../assets/img/boysgibrade6.jpg';
import b7 from '../assets/img/boysgibrade7.jpg';
import b8 from '../assets/img/boysgibrade8.jpg';
import PageHero from '../components/PageHero';
import Gallery from '../components/Gallery';
import ScriptureMarquee from '../components/ScriptureMarquee';
import { Reveal, SplitText } from '../components/motion';

const photos = [b0, b5, b1, b2, b3, b4, b6, b7, b8];

const Boys = () => (
  <div>
    <Helmet>
      <title>Boys Brigade | St. Stephen's Protestant Church</title>
      <meta
        name="description"
        content="The Boys Brigade at St. Stephen's Church: a gallery of the activities, training, and spiritual development of our young members."
      />
      <link rel="canonical" href="https://st-stephensprotestantchurch.vercel.app/boys" />
    </Helmet>

    <PageHero
      image={heroImg}
      eyebrow="Sure & Stedfast"
      title="Boys Brigade."
      crumb="Boys Brigade"
      subtitle="Discipline, leadership and Christian values — building the next generation of faithful men."
    />

    <ScriptureMarquee items={['Sure & Stedfast', 'Discipline', 'Leadership', 'Faith', 'Service']} />

    <section className="py-28 sm:py-32">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <p className="eyebrow">Gallery</p>
          </Reveal>
          <SplitText text="Moments on parade." className="heading mt-5 text-5xl text-ink sm:text-6xl" />
          <Reveal delay={0.15}>
            <p className="mt-6 text-lg text-ink-muted">Tap any photo to view it full screen.</p>
          </Reveal>
        </div>
        <Gallery images={photos} label="Boys Brigade photo" />
      </div>
    </section>
  </div>
);

export default Boys;
