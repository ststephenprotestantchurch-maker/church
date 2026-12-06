import { useEffect, useState } from 'react';
import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

/**
 * Sanity project settings. The project ID is public (it is visible in every
 * request the site makes), so it is safe to keep in the code. Override with
 * REACT_APP_SANITY_PROJECT_ID / REACT_APP_SANITY_DATASET if needed.
 */
export const SANITY_PROJECT_ID = process.env.REACT_APP_SANITY_PROJECT_ID || 'ghd133hp';
export const SANITY_DATASET = process.env.REACT_APP_SANITY_DATASET || 'production';
export const STUDIO_URL = process.env.REACT_APP_SANITY_STUDIO_URL || 'https://ststephens-church.sanity.studio';

export const sanityEnabled = Boolean(SANITY_PROJECT_ID);

export const client = sanityEnabled
  ? createClient({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
      apiVersion: '2025-02-19',
      useCdn: true,
      perspective: 'published', // never show unpublished drafts
    })
  : null;

const builder = sanityEnabled ? createImageUrlBuilder(client) : null;

/** Returns a resized image URL for a Sanity image, or the value itself if it is already a URL/import. */
export function imageUrl(source, width = 1600) {
  if (!source) return null;
  if (typeof source === 'string') return source;
  if (!builder) return null;
  return builder.image(source).width(width).auto('format').fit('max').url();
}

/* ------------------------------ queries ------------------------------ */

export const EVENTS_QUERY = `*[_type == "event"] | order(start desc) {
  _id, title, start, end, location, description, image
}`;

export const NEXT_EVENT_QUERY = `*[_type == "event" && coalesce(end, start) >= now()] | order(start asc)[0] {
  _id, title, start, end, location, description, image
}`;

export const POSTS_QUERY = `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) {
  _id, title, "slug": slug.current, excerpt, author, publishedAt, coverImage
}`;

export const POST_QUERY = `*[_type == "post" && slug.current == $slug][0] {
  _id, title, "slug": slug.current, excerpt, author, publishedAt, coverImage, body,
  "more": *[_type == "post" && slug.current != $slug && publishedAt <= now()] | order(publishedAt desc)[0...3] {
    _id, title, "slug": slug.current, publishedAt, coverImage
  }
}`;

/* ------------------------------- hook -------------------------------- */

const cache = new Map(); // key -> resolved data
const inflight = new Map(); // key -> pending promise

const keyOf = (query, params) => query + JSON.stringify(params || {});

function load(query, params = {}) {
  const key = keyOf(query, params);
  if (!inflight.has(key)) {
    const promise = client.fetch(query, params).then((data) => {
      cache.set(key, data);
      return data;
    });
    promise.catch(() => inflight.delete(key)); // allow a retry later
    inflight.set(key, promise);
  }
  return inflight.get(key);
}

/** Starts a request early (e.g. while the intro screen is showing) so the page has data when it appears. */
export function prefetch(query, params = {}) {
  if (sanityEnabled) load(query, params).catch(() => {});
}

/**
 * Fetches a GROQ query. Returns { data, loading, error }.
 * When Sanity is not configured or the request fails, `data` is `fallback`.
 */
export function useSanity(query, params = {}, fallback = null) {
  const key = keyOf(query, params);
  const [state, setState] = useState(() =>
    cache.has(key)
      ? { data: cache.get(key), loading: false, error: null }
      : { data: sanityEnabled ? null : fallback, loading: sanityEnabled, error: null }
  );

  useEffect(() => {
    if (!sanityEnabled) return undefined;
    if (cache.has(key)) {
      setState({ data: cache.get(key), loading: false, error: null });
      return undefined;
    }
    let cancelled = false;
    setState((s) => (s.loading ? s : { data: null, loading: true, error: null }));
    load(query, params)
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        // eslint-disable-next-line no-console
        console.warn('Sanity request failed, using built-in content.', error);
        if (!cancelled) setState({ data: fallback, loading: false, error });
      });
    return () => {
      cancelled = true;
    };
    // params is serialised into key
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return state;
}

/* ------------------------------ helpers ------------------------------ */

export function formatEventDate(start, end) {
  if (!start) return '';
  const s = new Date(start);
  const opts = { day: 'numeric', month: 'short', year: 'numeric' };
  if (!end) return s.toLocaleDateString('en-GB', opts);
  const e = new Date(end);
  if (s.toDateString() === e.toDateString()) return s.toLocaleDateString('en-GB', opts);
  const sameMonth = s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear();
  return sameMonth
    ? `${s.getDate()} – ${e.toLocaleDateString('en-GB', opts)}`
    : `${s.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} – ${e.toLocaleDateString('en-GB', opts)}`;
}

export function formatTime(start) {
  if (!start) return '';
  return new Date(start).toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true });
}

export function isPast(event) {
  return new Date(event.end || event.start) < new Date();
}
