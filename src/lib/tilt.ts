import gsap from 'gsap';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const MAX_TILT_DEG = 10;

/** Lifts a card and turns it a random amount, up to 10 degrees, while the pointer is on it. */
export function tiltIn(card: HTMLElement) {
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
  const rotation = (Math.random() * 2 - 1) * MAX_TILT_DEG;
  gsap.to(card, { y: -10, rotation, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
}

/** Settles the card back to rest. */
export function tiltOut(card: HTMLElement) {
  gsap.to(card, { y: 0, rotation: 0, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
}
