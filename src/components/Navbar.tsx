import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, CHAPTERS } from '../data/rorografo';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 340);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      <AnimatePresence>
        {visible && (
          <motion.header
            key="floating-navbar"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="fixed inset-x-0 top-0 z-40 border-b border-[#e6e6e6]/60 bg-[#ffffff]/72 backdrop-blur-md"
          >
            <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 md:px-8">
              <a
                href="#inicio"
                className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-[18px] leading-[1.25] text-[#1a1a1a]/85 transition-opacity duration-150 hover:opacity-65"
              >
                <img
                  src={BRAND.logo}
                  alt="Logotipo de Rorografo"
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 shrink-0 rounded-[8px] object-cover"
                />
                <span>{BRAND.name}</span>
              </a>

              <nav
                aria-label="Navegación principal"
                className="hidden items-center gap-7 md:flex"
              >
                {CHAPTERS.map((chapter) => (
                  <a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    className="shrink-0 whitespace-nowrap text-[16px] leading-[1.25] text-[#666666]/90 underline-offset-4 transition-colors duration-150 hover:text-[#1a1a1a] hover:underline"
                  >
                    {chapter.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="editorial-index-menu"
                aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú de capítulos'}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[16px] border border-[#e6e6e6] bg-[#ffffff]/80 text-[#1a1a1a] transition-colors duration-150 hover:border-[#999999] hover:bg-[#f2f2f2]"
              >
                <svg
                  width="16"
                  height="12"
                  viewBox="0 0 16 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="0" y="0" width="16" height="1.5" fill="#666666" />
                  <rect x="0" y="5.25" width="16" height="1.5" fill="#666666" />
                  <rect x="0" y="10.5" width="16" height="1.5" fill="#666666" />
                </svg>
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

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
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#ffffff]/92 px-6 py-6 backdrop-blur-md md:px-8"
          >
            <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-8">
              <a
                href="#inicio"
                onClick={() => setMenuOpen(false)}
                className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-[18px] leading-[1.25] text-[#1a1a1a]"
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
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[16px] border border-[#e6e6e6] bg-[#ffffff] text-[#1a1a1a] transition-colors duration-150 hover:border-[#1a1a1a] hover:bg-[#f2f2f2]"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 1L13 13M13 1L1 13"
                    stroke="#1a1a1a"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav
              aria-label="Índice de capítulos"
              className="mx-auto my-auto w-full max-w-[1200px] py-8"
            >
              <ul className="flex flex-col gap-5">
                {CHAPTERS.map((chapter) => (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="group inline-flex items-center gap-4 text-[24px] leading-[1.15] text-[#1a1a1a] transition-opacity duration-150 hover:opacity-65 md:text-[40px] md:leading-[1.1]"
                    >
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#000000] text-[18px] leading-none text-[#ffffff] tabular-nums">
                        {chapter.number}
                      </span>
                      <span>{chapter.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-[#e6e6e6] pt-6 text-[16px] leading-[1.25] text-[#666666]">
              <span>{BRAND.disciplines}</span>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#262626] px-4 py-3 text-[16px] leading-[1.25] text-[#ffffff] transition-opacity duration-150 hover:opacity-85"
                >
                  WhatsApp {BRAND.whatsappDisplay}
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[#e6e6e6] bg-[#ffffff] px-4 py-3 text-[16px] leading-[1.25] text-[#1a1a1a] transition-colors duration-150 hover:border-[#1a1a1a]"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
