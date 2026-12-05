import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLocationDot, faPhone, faPaperPlane, faClock } from '@fortawesome/free-solid-svg-icons';
import heroImg from '../assets/img/contacts.png';
import PageHero from '../components/PageHero';
import Map from '../components/Map';
import { Reveal, SplitText, Stagger, StaggerItem, TiltCard } from '../components/motion';

const EMAIL = 'st.stephenprotestantchurch@gmail.com';

const methods = [
  { icon: faPhone, label: 'Call us', info: '+234 703 223 9746', href: 'tel:+2347032239746' },
  { icon: faEnvelope, label: 'Email us', info: EMAIL, href: `mailto:${EMAIL}` },
  {
    icon: faLocationDot,
    label: 'Visit us',
    info: 'Nigerian Armed Forces Resettlement Centre, Oshodi',
    href: 'https://www.google.com/maps/search/?api=1&query=Nigerian+Armed+Forces+Resettlement+Centre+Oshodi+Lagos',
  },
];

function Field({ label, as = 'input', ...props }) {
  const Tag = as;
  return (
    <label className="group relative block">
      <Tag
        {...props}
        placeholder=" "
        className="peer w-full border-0 border-b-2 border-ink/15 bg-transparent px-0 pb-3 pt-6 text-ink outline-none transition-colors focus:border-crimson focus:ring-0"
      />
      <span className="pointer-events-none absolute left-0 top-6 text-ink-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-crimson peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest">
        {label}
      </span>
    </label>
  );
}

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  // Opens the visitor's email app with the message filled in.
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div>
      <Helmet>
        <title>Contact Us | St. Stephen's Protestant Church</title>
        <meta
          name="description"
          content="Reach out to St. Stephen's Protestant Church for enquiries, prayer and support. Find our phone number, email, and location in Oshodi, Lagos."
        />
        <link rel="canonical" href="https://st-stephensprotestantchurch.vercel.app/contact-us" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Church',
            name: "St. Stephen's Protestant Church",
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Nigerian Armed Forces Resettlement Centre',
              addressLocality: 'Oshodi',
              addressRegion: 'Lagos',
              addressCountry: 'NG',
            },
            telephone: '+2347032239746',
            email: EMAIL,
          })}
        </script>
      </Helmet>

      <PageHero
        image={heroImg}
        eyebrow="Reach out"
        title="We'd love to hear from you."
        crumb="Contact"
        subtitle="Contact us for support, information, prayer, or to get involved."
      />

      <section className="relative z-10 -mt-10">
        <Stagger className="container-x grid gap-6 md:grid-cols-3">
          {methods.map((m) => (
            <StaggerItem key={m.label}>
              <TiltCard>
                <a
                  href={m.href}
                  target={m.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group relative block h-full overflow-hidden rounded-[1.75rem] bg-white p-8 shadow-[0_30px_60px_-30px_rgba(20,16,14,0.35)] ring-1 ring-ink/5"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-crimson transition-transform duration-500 ease-out group-hover:scale-y-100" />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-crimson/10 text-xl text-crimson transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-white">
                    <FontAwesomeIcon icon={m.icon} />
                  </span>
                  <p className="relative mt-6 text-xs font-bold uppercase tracking-[0.25em] text-crimson transition-colors group-hover:text-white/80">
                    {m.label}
                  </p>
                  <p className="relative mt-2 text-base font-semibold [overflow-wrap:anywhere] text-ink transition-colors group-hover:text-white">
                    {m.info}
                  </p>
                </a>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="py-28 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow">Send a message</p>
            </Reveal>
            <SplitText text="Reach out to our church support." className="heading mt-5 text-5xl text-ink sm:text-6xl" />
            <Reveal delay={0.15}>
              <div className="mt-8 flex items-start gap-4 rounded-2xl bg-white p-6 ring-1 ring-ink/5">
                <FontAwesomeIcon icon={faClock} className="mt-1 text-crimson" />
                <div>
                  <p className="font-bold">Sunday Worship</p>
                  <p className="text-ink-muted">8:00 AM & 9:00 AM</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal from="left" delay={0.1}>
            <form onSubmit={submit} className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <Field label="Your name" name="name" required value={form.name} onChange={update('name')} />
                <Field label="Email" type="email" name="email" required value={form.email} onChange={update('email')} />
              </div>
              <Field label="Subject" name="subject" value={form.subject} onChange={update('subject')} />
              <Field label="Your message or prayer request" as="textarea" rows={5} name="message" required value={form.message} onChange={update('message')} />
              <motion.button whileTap={{ scale: 0.96 }} type="submit" className="btn btn-primary">
                Send message <FontAwesomeIcon icon={faPaperPlane} />
              </motion.button>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-28">
        <Reveal>
          <Map />
        </Reveal>
      </section>
    </div>
  );
};

export default Contact;
