import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckIcon, XIcon } from 'lucide-animated';
import type { ServiceCategory, ShowcaseProject } from '../data/rorografo';
import { AnimatedIcon } from './AnimatedIcon';
import DepthCarousel from './DepthCarousel';
import { ImageViewer } from './ImageViewer';
import { GradientCta } from './GradientCta';

// The carousel needs more than one slide to show its controls; slides repeat the project photo.
const GALLERY_SLIDES = 4;

interface ProjectLightboxProps {
  project: ShowcaseProject | null;
  onClose: () => void;
  onQuoteCategory: (category: ServiceCategory, note: string) => void;
}

export function ProjectLightbox({
  project,
  onClose,
  onQuoteCategory,
}: ProjectLightboxProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [viewing, setViewing] = useState<number | null>(null);
  const closeViewer = useCallback(() => setViewing(null), []);

  useEffect(() => {
    setImageFailed(false);
    if (!project) return;
    const probe = new Image();
    probe.onerror = () => setImageFailed(true);
    probe.src = project.image;
  }, [project]);

  const slides = useMemo(
    () =>
      project
        ? Array.from({ length: GALLERY_SLIDES }, () => ({ image: project.image, alt: project.imageAlt }))
        : [],
    [project]
  );

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      // Escape closes the image viewer first, so the project modal stays open underneath.
      if (event.key === 'Escape' && !document.querySelector('[data-image-viewer]')) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="editorial-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 dark:bg-black/60 p-4 md:p-8"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-[1040px] overflow-y-auto rounded-[12px] border border-white/20 bg-paper/70 p-6 backdrop-blur-[36px] backdrop-saturate-150 md:p-10"
          >
            <div className="flex items-center justify-between gap-4 pb-6">
              <div className="text-[16px] leading-[1.25] text-graphite">
                <span>{project.categoryLabel}</span>
                <span aria-hidden="true"> · </span>
                <span>{project.scope}</span>
                <span aria-hidden="true"> · </span>
                <span>{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-fog bg-paper text-ink transition-colors duration-150 hover:border-ink hover:bg-mist"
              >
                <AnimatedIcon icon={XIcon} size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-mist">
                  {imageFailed ? (
                    <div className="flex h-full w-full items-end p-8">
                      <span className="text-[24px] leading-[1.15] text-ink">
                        {project.title}
                      </span>
                    </div>
                  ) : (
                    <DepthCarousel
                      items={slides}
                      radius={12}
                      cardWidth={600}
                      cardHeight={448}
                      onSlideClick={(index) => setViewing(index)}
                      className="depth-carousel--contain min-h-0!"
                    />
                  )}
                </div>
                {viewing !== null && (
                  <ImageViewer items={slides} initialIndex={viewing} onClose={closeViewer} />
                )}
              </div>

              <div className="flex flex-col gap-6 lg:col-span-5">
                <h2
                  id="lightbox-project-title"
                  className="text-[24px] leading-[1.15] text-ink md:text-[40px] md:leading-[1.1] [text-wrap:balance]"
                >
                  {project.title}
                </h2>

                <p className="text-[18px] leading-[1.25] text-graphite">{project.summary}</p>

                <div>
                  <p className="mb-4 text-[12px] leading-[1.2] text-graphite">Qué incluye</p>
                  <ul className="grid gap-4">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[16px] leading-[1.25] text-ink"
                      >
                        <AnimatedIcon icon={CheckIcon} size={18} className="mt-px" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <GradientCta
                    onClick={() => {
                      onQuoteCategory(
                        project.category,
                        `Me interesa un proyecto similar a: ${project.title}.`
                      );
                      onClose();
                    }}
                  >
                    Cotizar un proyecto similar
                  </GradientCta>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-[8px] border border-fog bg-paper px-4 py-3 text-[16px] leading-[1.25] text-ink transition-colors duration-150 hover:border-ink"
                  >
                    Seguir explorando
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
