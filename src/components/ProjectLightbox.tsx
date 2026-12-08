import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { ServiceCategory, ShowcaseProject } from '../data/rorografo';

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

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1a1a]/35 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-[1040px] overflow-y-auto rounded-[16px] border border-[#e6e6e6] bg-[#ffffff] p-6 md:p-10"
          >
            <div className="flex items-center justify-between gap-4 pb-6">
              <div className="text-[16px] leading-[1.25] text-[#666666]">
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
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-[#e6e6e6] bg-[#ffffff] text-[#1a1a1a] transition-colors duration-150 hover:border-[#1a1a1a] hover:bg-[#f2f2f2]"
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

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#f2f2f2]">
                  {imageFailed ? (
                    <div className="flex h-full w-full items-end p-8">
                      <span className="text-[24px] leading-[1.15] text-[#1a1a1a]">
                        {project.title}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-6 lg:col-span-5">
                <h2
                  id="lightbox-project-title"
                  className="text-[24px] leading-[1.15] text-[#1a1a1a] md:text-[40px] md:leading-[1.1] [text-wrap:balance]"
                >
                  {project.title}
                </h2>

                <p className="text-[18px] leading-[1.25] text-[#666666]">
                  {project.summary}
                </p>

                <div>
                  <p className="mb-3 text-[12px] leading-[1.2] text-[#999999]">
                    Qué incluye
                  </p>
                  <ul className="flex flex-col">
                    {project.deliverables.map((item, index) => (
                      <li
                        key={item}
                        className={`px-3 py-3 text-[16px] leading-[1.25] text-[#1a1a1a] ${
                          index % 2 === 0 ? 'bg-[#f2f2f2]' : 'bg-[#ffffff]'
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onQuoteCategory(
                        project.category,
                        `Me interesa un proyecto similar a: ${project.title}.`
                      );
                      onClose();
                    }}
                    className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-[8px] bg-[#262626] px-4 py-3 text-[16px] leading-[1.25] text-[#ffffff] transition-opacity duration-150 hover:opacity-85"
                  >
                    Cotizar un proyecto similar
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-[8px] border border-[#e6e6e6] bg-[#ffffff] px-4 py-3 text-[16px] leading-[1.25] text-[#1a1a1a] transition-colors duration-150 hover:border-[#1a1a1a]"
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
