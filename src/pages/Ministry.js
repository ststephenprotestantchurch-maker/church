import React from 'react';
import { Helmet } from 'react-helmet-async';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import heroImg from '../assets/img/choir.JPG';
import women from '../assets/img/womens.jpg';
import children from '../assets/img/childrens.jpg';
import ushers from '../assets/img/ushers.jpg';
import boys from '../assets/img/boysgibrade.jpg';
import men from '../assets/img/menfellowship.jpg';
import choir from '../assets/img/choirs.jpg';
import youth from '../assets/img/youthf.jpg';
import retreat from '../assets/img/retreat.jpg';
import PageHero from '../components/PageHero';
import { CurtainImage, Reveal, SplitText } from '../components/motion';

const ministries = [
  {
    title: "Women's Guild",
    text: 'Women growing together in prayer, the Word and service to families and the wider church.',
    image: women,
  },
  {
    title: "Children's Ministry",
    text: 'Fun, faith-filled worship and Bible teaching that plants seeds of faith early.',
    image: children,
  },
  {
    title: 'Youth Fellowship',
    text: 'Engaging young people in faith, fellowship, and growth.',
    image: youth,
  },
  {
    title: 'Choir',
    text: 'Leading the congregation into God’s presence through music and praise.',
    image: choir,
  },
  {
    title: 'Ushers',
    text: 'The first smile at the door, serving every worshipper with order and warmth.',
    image: ushers,
  },
  {
    title: "Men's Fellowship",
    text: 'Men encouraging one another to lead their homes and serve with integrity.',
    image: men,
  },
  {
    title: 'Boys Brigade',
    text: 'Discipline, leadership and Christian values for boys and young men.',
    image: boys,
    link: '/boys',
    cta: 'View gallery',
  },
];

const Ministry = () => (
  <div>
    <Helmet>
      <title>Ministries | St. Stephen's Protestant Church</title>
      <meta
        name="description"
        content="Ministries at St. Stephen's church including Women, Children, Youth, Choir, Ushers, Boys Brigade, and Men's Fellowship."
      />
    </Helmet>

    <PageHero
      image={heroImg}
      eyebrow="Get involved"
      title="Find your place to serve."
      crumb="Ministries"
      subtitle="Every member has a gift. Discover a ministry where you can grow, belong and make a difference."
    />

    <section className="py-28 sm:py-36">
      <div className="container-x space-y-28 sm:space-y-36">
        {ministries.map((m, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={m.title} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                <CurtainImage
                  src={m.image}
                  alt={m.title}
                  color={flip ? 'bg-gold' : 'bg-crimson'}
                  className={`aspect-[16/11] ${flip ? 'rounded-[2rem] rounded-tl-[8rem]' : 'rounded-[2rem] rounded-br-[8rem]'}`}
                />
              </div>
              <div className="lg:col-span-5">
                <Reveal>
                  <p className="font-display text-8xl leading-none text-crimson/20">{String(i + 1).padStart(2, '0')}</p>
                </Reveal>
                <SplitText text={m.title} className="heading -mt-6 text-5xl text-ink sm:text-6xl" />
                <Reveal delay={0.15}>
                  <p className="mt-6 text-lg leading-relaxed text-ink-muted">{m.text}</p>
                  {m.link ? (
                    <NavLink to={m.link} className="btn btn-primary mt-8">
                      {m.cta} <FontAwesomeIcon icon={faArrowRight} />
                    </NavLink>
                  ) : (
                    <NavLink
                      to="/contact-us"
                      className="group mt-8 inline-flex items-center gap-3 font-bold text-crimson"
                    >
                      <span className="relative">
                        Join this ministry
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-crimson transition-transform duration-500 group-hover:scale-x-100" />
                      </span>
                      <FontAwesomeIcon icon={faArrowRight} className="transition-transform group-hover:translate-x-1" />
                    </NavLink>
                  )}
                </Reveal>
              </div>
            </article>
          );
        })}
      </div>
    </section>

    {/* retreat call-out */}
    <section className="container-x pb-28">
      <Reveal>
        <NavLink to="/retreat" className="group relative block h-[420px] overflow-hidden rounded-[2rem] bg-ink">
          <img
            src={retreat}
            alt="Church workers retreat"
            loading="lazy"
            className="h-full w-full object-cover opacity-60 transition duration-[1.4s] ease-out group-hover:scale-105 group-hover:opacity-75"
          />
          <div className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-ink/90 to-transparent p-8 sm:p-14">
            <p className="eyebrow !text-gold">For our workers</p>
            <h2 className="heading mt-4 text-5xl text-cream sm:text-6xl">Church Workers Retreat</h2>
            <span className="btn btn-light mt-8">
              See the retreat <FontAwesomeIcon icon={faArrowRight} />
            </span>
          </div>
        </NavLink>
      </Reveal>
    </section>
  </div>
);

export default Ministry;
