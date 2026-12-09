import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Figure } from '@/components/case/Figure';
import { ArrowRight } from '@/components/ui/Icons';
import { Text } from '@/components/case/Text';
import type { CaseImage } from '@/content/caseStudies';
import { cn } from '@/lib/cn';
import { imageExists } from '@/lib/images';

type CarouselProps = {
  images: CaseImage[];
  /** Accessible name, e.g. "Final Product screenshots". */
  label: string;
};

const arrowClass =
  'inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-ink transition-colors duration-200 hover:border-ink disabled:pointer-events-none disabled:opacity-35';

/**
 * Screenshot carousel. One slide at a time, full width.
 *
 * - Swipe or trackpad-scroll on the image (native scroll snapping), use the
 *   arrow buttons, the thumbnails, or the ← → keys while focus is inside.
 * - The caption and "2 / 6" counter follow the current slide.
 * - Click a slide to open it full size (same lightbox as other figures).
 * - No autoplay; motion is instant for people who prefer reduced motion.
 */
export function Carousel({ images, label }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = images.length;
  const current = images[index];

  const goTo = useCallback(
    (next: number) => {
      const track = trackRef.current;
      if (!track) return;
      const target = Math.max(0, Math.min(count - 1, next));
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({ left: target * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
      setIndex(target);
    },
    [count],
  );

  // Follow swipes and trackpad scrolling.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!track.clientWidth) return;
        setIndex(Math.round(track.scrollLeft / track.clientWidth));
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the current slide in place when the width changes.
  const indexRef = useRef(index);
  useEffect(() => {
    indexRef.current = index;
  }, [index]);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => {
      track.scrollTo({ left: indexRef.current * track.clientWidth, behavior: 'auto' });
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    // Leave the keys alone inside the full-size view.
    if ((event.target as HTMLElement).closest('dialog')) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="flex flex-col gap-4"
    >
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, slide) => (
          <div
            key={image.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slide + 1} of ${count}`}
            aria-hidden={slide !== index}
            inert={slide !== index}
            className="w-full shrink-0 snap-center snap-always"
          >
            <Figure image={image} showCaption={false} />
          </div>
        ))}
      </div>

      <div className="flex items-start justify-between gap-4">
        <div aria-live="polite" className="min-w-0 text-small text-ink-muted">
          <Text>{current?.caption ?? ''}</Text>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="mr-1 text-small text-ink-muted tabular-nums" aria-hidden="true">
            {index + 1} / {count}
          </span>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous screenshot"
            className={arrowClass}
          >
            <ArrowRight className="size-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === count - 1}
            aria-label="Next screenshot"
            className={arrowClass}
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>

      {/* Thumbnails */}
      <ul
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      >
        {images.map((image, slide) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => goTo(slide)}
              aria-label={`Show screenshot ${slide + 1}`}
              aria-current={slide === index ? 'true' : undefined}
              className={cn(
                'block w-full overflow-hidden rounded-tag border-2 transition duration-200',
                slide === index
                  ? 'border-ink opacity-100'
                  : 'border-transparent opacity-55 hover:opacity-90',
              )}
            >
              {imageExists(image.src) ? (
                <img
                  src={image.src}
                  alt=""
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-video w-full object-cover object-top"
                />
              ) : (
                <span className="block aspect-video w-full bg-surface bg-grid" />
              )}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
