import type { ReactNode } from 'react';
import { ArrowRightIcon } from 'lucide-animated';
import { AnimatedIcon } from './AnimatedIcon';

interface GradientCtaProps {
  children: ReactNode;
  icon?: typeof ArrowRightIcon;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  /** Fades in with the hero on load. */
  entrance?: boolean;
}

/**
 * Primary action: a 2px grayscale ring that sweeps around a solid fill.
 * Corners stay at 8px and the fill inverts with the theme, per DESIGN.md.
 * The ring is decorative; the .cta-ring rule stops it for reduced motion.
 */
export function GradientCta({
  children,
  icon = ArrowRightIcon,
  className = '',
  href,
  target,
  rel,
  onClick,
  entrance = false,
}: GradientCtaProps) {
  const outer = `group inline-flex cursor-pointer rounded-[8px] p-[3px] cta-ring ${className}`;
  const inner = (
    <span className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[5px] bg-solid px-5 py-3 text-[16px] leading-[1.25] text-on-solid transition-opacity duration-150 group-hover:opacity-90">
      {children}
      <AnimatedIcon icon={icon} size={16} />
    </span>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={outer} data-bento-item={entrance ? '' : undefined}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={outer} data-bento-item={entrance ? '' : undefined}>
      {inner}
    </button>
  );
}
