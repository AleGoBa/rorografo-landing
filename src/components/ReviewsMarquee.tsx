import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { REVIEWS, type Review } from '../data/reviews';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="w-[300px] shrink-0 rounded-[12px] border border-white/20 bg-fog/70 p-5">
      <blockquote className="text-[16px] leading-[1.25] text-ink">{review.body}</blockquote>
      <figcaption className="mt-6 flex flex-col gap-1">
        <span className="text-[16px] leading-[1.25] text-ink">{review.name}</span>
        <span className="text-[12px] leading-[1.2] text-graphite">{review.context}</span>
      </figcaption>
    </figure>
  );
}

function MarqueeRow({ items, reverse = false }: { items: Review[]; reverse?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
      tweenRef.current = gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration: 40, ease: 'none', repeat: -1 }
      );
    },
    { scope: trackRef, dependencies: [reverse] }
  );

  // The second copy exists only to make the -50% loop seamless; hide it from assistive tech.
  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => tweenRef.current?.pause()}
      onMouseLeave={() => tweenRef.current?.play()}
    >
      <div ref={trackRef} className="flex w-max gap-4">
        <div className="flex gap-4">
          {items.map((review) => (
            <ReviewCard key={review.name + review.context} review={review} />
          ))}
        </div>
        <div aria-hidden="true" className="flex gap-4">
          {items.map((review) => (
            <ReviewCard key={review.name + review.context} review={review} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ReviewsMarquee() {
  const half = Math.ceil(REVIEWS.length / 2);

  return (
    <div className="relative mt-12 flex flex-col gap-4">
      <MarqueeRow items={REVIEWS.slice(0, half)} />
      <MarqueeRow items={REVIEWS.slice(half)} reverse />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-paper to-transparent md:w-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-paper to-transparent md:w-40"
      />
    </div>
  );
}
