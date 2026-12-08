import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type { RefObject } from 'react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const EASE = 'power3.out';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Scroll-triggered GSAP reveals, driven by data attributes inside `scope`:
 * - data-reveal: the text rises line by line out of a mask.
 * - data-reveal-stagger: the element's direct children rise in sequence.
 * - data-cards (with data-reveal-stagger): once revealed, those children float gently.
 * - data-count-to / data-count-suffix / data-count-pad: a number counts up.
 * Under prefers-reduced-motion every element shows its final state and nothing floats.
 */
export function useGsapReveals(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    (_context, contextSafe) => {
      const root = scope.current;
      if (!root) return;
      const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;

      root.querySelectorAll<HTMLElement>('[data-count-to]').forEach((el) => {
        const to = Number(el.dataset.countTo);
        const suffix = el.dataset.countSuffix ?? '';
        const pad = Number(el.dataset.countPad ?? 0);
        const format = (value: number) =>
          `${String(Math.round(value)).padStart(pad, '0')}${suffix}`;

        if (reduced) {
          el.textContent = format(to);
          return;
        }

        const counter = { value: 0 };
        el.textContent = format(0);
        gsap.to(counter, {
          value: to,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = format(counter.value);
          },
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      if (reduced) return;

      gsap.from(Array.from(root.querySelectorAll<HTMLElement>('[data-bento-item]')), {
        y: 16,
        opacity: 0,
        duration: 0.15,
        ease: 'power2.out',
        stagger: 0.05,
      });

      // One tween per card. A stagger inside a repeating tween re-applies its offsets on every
      // loop, so cards stalled for up to ~2s at random moments. A random delay now applies once.
      const startFloat = contextSafe?.((cards: Element[]) => {
        cards.forEach((card) => {
          gsap.to(card, {
            y: -10,
            duration: 1.69,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          });
        });
      });

      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
        gsap.from(split.lines, {
          yPercent: 110,
          duration: 0.8,
          ease: EASE,
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      root.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
        const children = Array.from(group.children);
        const isCards = group.hasAttribute('data-cards');
        // Each card starts floating the moment its own slide-in ends, not after the whole group.
        const reveal = gsap.timeline({
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        });
        children.forEach((child, index) => {
          reveal.from(
            child,
            {
              y: 32,
              opacity: 0,
              duration: 0.8,
              ease: EASE,
              onComplete: isCards ? () => startFloat?.([child]) : undefined,
            },
            index * 0.1
          );
        });
      });
    },
    { scope }
  );
}
