import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { MenuIcon, XIcon } from 'lucide-animated';
import { BRAND, CHAPTERS } from '../data/rorografo';
import type { ThemePreference } from '../hooks/useTheme';
import { AnimatedIcon } from './AnimatedIcon';
import { ThemeSwitch } from './ThemeSwitch';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

interface NavbarProps {
  theme: ThemePreference;
  onThemeChange: (next: ThemePreference) => void;
}

export function Navbar({ theme, onThemeChange }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('[data-nav-item]', {
        y: -12,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.06,
      });
    },
    { scope: headerRef }
  );

  // Opening moves focus into the index; closing returns it to the button that opened it.
  useEffect(() => {
    if (menuOpen) {
      closeButtonRef.current?.focus();
    } else if (wasOpenRef.current) {
      menuButtonRef.current?.focus();
    }
    wasOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-40 border-b border-fog bg-paper">
        <div className="mx-auto flex h-16 max-w-[1200px] 2xl:max-w-[1440px] items-center justify-between gap-4 px-6 md:gap-8 md:px-8">
          <a
            href="#inicio"
            data-nav-item
            className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-[18px] leading-[1.25] text-ink transition-opacity duration-150 hover:opacity-65"
          >
            <img
              src={BRAND.logo}
              alt="Logotipo de Rorografo"
              referrerPolicy="no-referrer"
              className="h-7 w-7 shrink-0 rounded-[8px] object-cover"
            />
            <span className="hidden min-[360px]:inline">{BRAND.name}</span>
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
            {CHAPTERS.map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                data-nav-item
                className="relative shrink-0 whitespace-nowrap text-[16px] leading-[1.25] text-graphite transition-colors duration-150 hover:text-ink after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:content-[''] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
              >
                {chapter.label}
              </a>
            ))}
          </nav>

          <div data-nav-item className="flex items-center gap-3">
            <ThemeSwitch theme={theme} onChange={onThemeChange} />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="editorial-index-menu"
              aria-label="Menú de capítulos"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-ink bg-paper text-ink transition-colors duration-150 hover:bg-mist lg:hidden"
            >
              <AnimatedIcon icon={MenuIcon} size={18} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="editorial-drawer"
            id="editorial-index-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Índice de Rorografo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-paper px-6 py-6"
          >
            <div className="mx-auto flex w-full max-w-[1200px] 2xl:max-w-[1440px] items-center justify-between gap-8">
              <a
                href="#inicio"
                onClick={() => setMenuOpen(false)}
                className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-[18px] leading-[1.25] text-ink"
              >
                <img
                  src={BRAND.logo}
                  alt="Logotipo de Rorografo"
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 shrink-0 rounded-[8px] object-cover"
                />
                <span>{BRAND.name}</span>
              </a>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-ink bg-paper text-ink transition-colors duration-150 hover:bg-mist"
              >
                <AnimatedIcon icon={XIcon} size={16} />
              </button>
            </div>

            <nav aria-label="Índice de capítulos" className="mx-auto my-auto w-full max-w-[1200px] 2xl:max-w-[1440px] py-8">
              <ul className="flex flex-col gap-5">
                {CHAPTERS.map((chapter) => (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex items-center gap-4 text-[24px] leading-[1.15] text-ink transition-opacity duration-150 hover:opacity-65 md:text-[40px] md:leading-[1.1]"
                    >
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-badge text-[18px] leading-none text-on-badge tabular-nums">
                        {chapter.number}
                      </span>
                      <span>{chapter.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <p className="mx-auto w-full max-w-[1200px] 2xl:max-w-[1440px] text-[16px] leading-[1.25] text-graphite">
              {BRAND.disciplines}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
