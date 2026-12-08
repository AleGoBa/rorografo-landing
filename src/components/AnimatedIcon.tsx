import { useEffect, useRef } from 'react';
import type { ArrowRightIcon } from 'lucide-animated';

interface IconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface AnimatedIconProps {
  icon: typeof ArrowRightIcon;
  size?: number;
  className?: string;
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const INTRO_MS = 900;

/**
 * Plays once on mount, then again while the enclosing button, link or list item is
 * hovered or focused: the same gesture the ERP customers app uses for its animated icons.
 * lucide-animated stays in its animated pose until stopAnimation runs, so the intro
 * settles back to rest on its own unless the pointer or focus is already on the control.
 * lucide-animated does not read prefers-reduced-motion itself, so playback is skipped
 * here when the user has asked for less motion.
 */
export function AnimatedIcon({ icon: Icon, size = 16, className }: AnimatedIconProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<IconHandle>(null);

  useEffect(() => {
    const host = wrapRef.current?.closest('button, a, li') ?? wrapRef.current?.parentElement;
    if (!host) return;

    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    let engaged = false;

    const start = () => {
      if (reduced) return;
      engaged = true;
      iconRef.current?.startAnimation();
    };
    const stop = () => {
      engaged = false;
      iconRef.current?.stopAnimation();
    };

    let settle: number | undefined;
    if (!reduced) {
      iconRef.current?.startAnimation();
      settle = window.setTimeout(() => {
        if (!engaged) iconRef.current?.stopAnimation();
      }, INTRO_MS);
    }

    host.addEventListener('mouseenter', start);
    host.addEventListener('mouseleave', stop);
    host.addEventListener('focusin', start);
    host.addEventListener('focusout', stop);

    return () => {
      window.clearTimeout(settle);
      host.removeEventListener('mouseenter', start);
      host.removeEventListener('mouseleave', stop);
      host.removeEventListener('focusin', start);
      host.removeEventListener('focusout', stop);
    };
  }, []);

  return (
    <span
      ref={wrapRef}
      aria-hidden="true"
      className={`inline-flex shrink-0 ${className ?? ''}`}
    >
      <Icon ref={iconRef} size={size} animateOnHover={false} />
    </span>
  );
}
