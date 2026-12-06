import React from 'react';
import { Helmet } from 'react-helmet-async';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faFeatherPointed } from '@fortawesome/free-solid-svg-icons';
import heroImg from '../assets/img/churh3.jpg';
import placeholder from '../assets/img/chuch1.jpg';
import PageHero from '../components/PageHero';
import { Reveal, SplitText, Stagger, StaggerItem, TiltCard } from '../components/motion';
import { POSTS_QUERY, imageUrl, useSanity } from '../lib/sanity';
import { fallbackPosts } from '../lib/fallbackContent';

export const formatPostDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

function PostCard({ post, large = false }) {
  return (
    <TiltCard max={large ? 3 : 6}>
      <NavLink
        to={`/blog/${post.slug}`}
        className={`group block overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-ink/5 transition-shadow hover:shadow-2xl ${
          large ? 'lg:grid lg:grid-cols-2' : ''
        }`}
      >
        <div className={`relative overflow-hidden ${large ? 'aspect-[16/10] lg:aspect-auto lg:h-full' : 'aspect-[16/10]'}`}>
          <img
            src={imageUrl(post.coverImage, large ? 1400 : 800) || placeholder}
            alt={post.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          />
          {large && (
            <span className="absolute left-5 top-5 rounded-full bg-crimson px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
              Latest
            </span>
          )}
        </div>
        <div className={large ? 'p-8 sm:p-12 lg:flex lg:flex-col lg:justify-center' : 'p-7'}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">
            {formatPostDate(post.publishedAt)}
            {post.author && <span className="text-ink-muted"> · {post.author}</span>}
          </p>
          <h3 className={`heading mt-3 text-ink ${large ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}>{post.title}</h3>
          {post.excerpt && (
            <p className={`mt-4 text-ink-muted ${large ? 'text-lg' : 'line-clamp-3'}`}>{post.excerpt}</p>
          )}
          <span className="mt-6 inline-flex items-center gap-2 font-bold text-crimson">
            Read more
            <FontAwesomeIcon icon={faArrowRight} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </NavLink>
    </TiltCard>
  );
}

const Blog = () => {
  const { data, loading } = useSanity(POSTS_QUERY, {}, fallbackPosts);
  const posts = data || [];
  const [featured, ...rest] = posts;

  return (
    <div>
      <Helmet>
        <title>Blog | St. Stephen's Protestant Church</title>
        <meta
          name="description"
          content="Devotionals, sermons, news and stories from St. Stephen's Protestant Church, NAF Chaplaincy (Protestant), Oshodi."
        />
        <link rel="canonical" href="https://st-stephensprotestantchurch.vercel.app/blog" />
      </Helmet>

      <PageHero
        image={heroImg}
        eyebrow="Words of faith"
        title="Stories, sermons & news."
        crumb="Blog"
        subtitle="Devotionals, teaching and news from our church family."
      />

      <section className="py-28 sm:py-32">
        <div className="container-x">
          {loading && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="animate-pulse overflow-hidden rounded-[2rem] bg-white">
                  <div className="aspect-[16/10] bg-ink/10" />
                  <div className="space-y-3 p-7">
                    <div className="h-3 w-28 rounded bg-ink/10" />
                    <div className="h-7 w-3/4 rounded bg-ink/10" />
                    <div className="h-3 w-full rounded bg-ink/10" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && posts.length === 0 && (
            <Reveal className="mx-auto max-w-lg py-16 text-center">
              <span className="mx-auto flex h-16 w-16 animate-float items-center justify-center rounded-2xl bg-crimson text-2xl text-white">
                <FontAwesomeIcon icon={faFeatherPointed} />
              </span>
              <h2 className="heading mt-8 text-4xl text-ink">New posts are on the way.</h2>
              <p className="mt-4 text-ink-muted">Check back soon for devotionals, sermons and church news.</p>
            </Reveal>
          )}

          {featured && (
            <Reveal>
              <PostCard post={featured} large />
            </Reveal>
          )}

          {rest.length > 0 && (
            <>
              <div className="mb-10 mt-24">
                <Reveal>
                  <p className="eyebrow">More reading</p>
                </Reveal>
                <SplitText text="From the archive." className="heading mt-5 text-4xl text-ink sm:text-5xl" />
              </div>
              <Stagger className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((post) => (
                  <StaggerItem key={post._id}>
                    <PostCard post={post} />
                  </StaggerItem>
                ))}
              </Stagger>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
