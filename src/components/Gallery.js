import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight, faXmark, faExpand } from '@fortawesome/free-solid-svg-icons';
import { ease } from './motion';

/** Masonry photo grid with a shared-element lightbox (click, arrows, Esc). */
const Gallery = ({ images, label = 'Photo' }) => {
  const [active, setActive] = useState(null);

  const close = () => setActive(null);
  const step = useCallback(
    (dir) => setActive((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active, step]);

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {images.map((src, i) => (
          <motion.button
            key={src}
            onClick={() => setActive(i)}
            className="group relative mb-5 block w-full overflow-hidden rounded-2xl bg-ink/10"
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease }}
            aria-label={`Open ${label} ${i + 1}`}
          >
            <motion.img
              layoutId={`img-${src}`}
              src={src}
              alt={`${label} ${i + 1}`}
              loading="lazy"
              className="w-full transition-transform duration-[1.2s] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/70 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="flex h-11 w-11 translate-y-4 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:translate-y-0">
                <FontAwesomeIcon icon={faExpand} />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
            <motion.img
              key={images[active]}
              layoutId={`img-${images[active]}`}
              src={images[active]}
              alt={`${label} ${active + 1}`}
              className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              transition={{ duration: 0.5, ease }}
            />
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm tracking-widest text-cream/70">
              {active + 1} / {images.length}
            </p>
            {[
              { dir: -1, icon: faChevronLeft, pos: 'left-4', label: 'Previous' },
              { dir: 1, icon: faChevronRight, pos: 'right-4', label: 'Next' },
            ].map((b) => (
              <button
                key={b.dir}
                onClick={(e) => {
                  e.stopPropagation();
                  step(b.dir);
                }}
                className={`absolute ${b.pos} top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-crimson`}
                aria-label={b.label}
              >
                <FontAwesomeIcon icon={b.icon} />
              </button>
            ))}
            <button
              onClick={close}
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:rotate-90 hover:bg-crimson"
              aria-label="Close"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
