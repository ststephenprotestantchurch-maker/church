import React from 'react';
import { Helmet } from 'react-helmet-async';
import { NavLink, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PortableText } from '@portabletext/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import fallbackHero from '../assets/img/churh3.jpg';
import placeholder from '../assets/img/chuch1.jpg';
import PageHero from '../components/PageHero';
import { Reveal, Stagger, StaggerItem } from '../components/motion';
import { POST_QUERY, imageUrl, useSanity } from '../lib/sanity';
import { formatPostDate } from './Blog';

/** How each kind of rich-text block from the CMS is displayed. */
const components = {
  block: {
    normal: ({ children }) => <p className="mt-6 text-lg leading-[1.85] text-ink/85">{children}</p>,
    h2: ({ children }) => <h2 className="heading mt-14 text-4xl text-ink">{children}</h2>,
    h3: ({ children }) => <h3 className="heading mt-10 text-3xl text-ink">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="my-10 border-l-4 border-crimson pl-6 font-display text-2xl italic leading-snug text-ink sm:text-3xl">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mt-6 list-disc space-y-2 pl-6 text-lg text-ink/85 marker:text-crimson">{children}</ul>,
    number: ({ children }) => <ol className="mt-6 list-decimal space-y-2 pl-6 text-lg text-ink/85 marker:text-crimson">{children}</ol>,
  },
  marks: {
    link: ({ value, children }) => {
      const external = /^https?:\/\//.test(value?.href || '');
      return (
        <a
          href={value?.href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className="font-semibold text-crimson underline decoration-crimson/30 underline-offset-4 hover:decoration-crimson"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => (
      <figure className="my-12">
        <img src={imageUrl(value, 1400)} alt={value.alt || ''} loading="lazy" className="w-full rounded-[1.5rem]" />
        {value.caption && <figcaption className="mt-3 text-center text-sm text-ink-muted">{value.caption}</figcaption>}
      </figure>
    ),
    scripture: ({ value }) => (
      <aside className="my-12 rounded-[1.5rem] bg-ink p-8 text-cream sm:p-10">
        <p className="font-display text-2xl italic leading-snug sm:text-3xl">“{value.text}”</p>
        {value.reference && (
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-gold">{value.reference}</p>
        )}
      </aside>
    ),
  },
};

function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      style={{ scaleY }}
      className="fixed left-0 top-0 z-40 hidden h-screen w-1 origin-top bg-crimson lg:block"
      aria-hidden="true"
    />
  );
}

const BlogPost = () => {
  const { slug } = useParams();
  const { data: post, loading } = useSanity(POST_QUERY, { slug }, null);

  if (loading) {
    return <div className="h-[72vh] min-h-[480px] animate-pulse bg-ink" />;
  }

  if (!post) {
    return (
      <div className="container-x flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
        <p className="eyebrow">Not found</p>
        <h1 className="heading mt-5 text-5xl text-ink">We couldn't find that post.</h1>
        <NavLink to="/blog" className="btn btn-primary mt-10">
          <FontAwesomeIcon icon={faArrowLeft} /> Back to the blog
        </NavLink>
      </div>
    );
  }

  return (
    <article>
      <Helmet>
        <title>{post.title} | St. Stephen's Protestant Church</title>
        {post.excerpt && <meta name="description" content={post.excerpt} />}
        <meta property="og:title" content={post.title} />
        {post.excerpt && <meta property="og:description" content={post.excerpt} />}
        {post.coverImage && <meta property="og:image" content={imageUrl(post.coverImage, 1200)} />}
        <meta property="og:type" content="article" />
        <link rel="canonical" href={`https://st-stephensprotestantchurch.vercel.app/blog/${post.slug}`} />
      </Helmet>

      <ReadingProgress />

      <PageHero
        image={imageUrl(post.coverImage, 2000) || fallbackHero}
        eyebrow={[formatPostDate(post.publishedAt), post.author].filter(Boolean).join(' · ')}
        title={post.title}
        crumb="Blog"
        subtitle={post.excerpt}
      />

      <div className="container-x py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <NavLink to="/blog" className="group inline-flex items-center gap-2 text-sm font-bold text-crimson">
              <FontAwesomeIcon icon={faArrowLeft} className="transition-transform group-hover:-translate-x-1" />
              All posts
            </NavLink>
          </Reveal>
          <Reveal delay={0.1} className="[&>*:first-child]:mt-8">
            {post.body ? <PortableText value={post.body} components={components} /> : null}
          </Reveal>
        </div>
      </div>

      {post.more?.length > 0 && (
        <section className="bg-cream-deep py-24">
          <div className="container-x">
            <h2 className="heading text-4xl text-ink sm:text-5xl">Keep reading</h2>
            <Stagger className="mt-12 grid gap-8 md:grid-cols-3">
              {post.more.map((p) => (
                <StaggerItem key={p._id}>
                  <NavLink to={`/blog/${p.slug}`} className="group block">
                    <div className="aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                      <img
                        src={imageUrl(p.coverImage, 800) || placeholder}
                        alt={p.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                      />
                    </div>
                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-crimson">
                      {formatPostDate(p.publishedAt)}
                    </p>
                    <h3 className="heading mt-2 flex items-start justify-between gap-4 text-2xl text-ink">
                      {p.title}
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="mt-2 shrink-0 text-base text-crimson transition-transform group-hover:translate-x-1"
                      />
                    </h3>
                  </NavLink>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </article>
  );
};

export default BlogPost;
