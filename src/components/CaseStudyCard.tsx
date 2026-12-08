import { useState } from 'react';
import { motion } from 'motion/react';
import type { ShowcaseProject } from '../data/rorografo';

interface CaseStudyCardProps {
  project: ShowcaseProject;
  index?: number;
  onSelect: (project: ShowcaseProject) => void;
}

export function CaseStudyCard({
  project,
  index = 0,
  onSelect,
}: CaseStudyCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      className="group"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="block w-full cursor-pointer text-left"
        aria-label={`Ver detalles de ${project.title}`}
      >
        <div className="aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#f2f2f2]">
          {imageFailed ? (
            <div className="flex h-full w-full flex-col justify-between p-6 text-left">
              <span className="text-[12px] leading-[1.2] text-[#666666]">
                {project.categoryLabel}
              </span>
              <span className="text-[24px] leading-[1.15] text-[#1a1a1a]">
                {project.title}
              </span>
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
          )}
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-[16px] leading-[1.25] text-[#1a1a1a] underline-offset-4 group-hover:underline">
              {project.title}
            </h3>
            <span
              aria-hidden="true"
              className="shrink-0 text-[16px] leading-[1.25] text-[#999999] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#1a1a1a]"
            >
              →
            </span>
          </div>
          <p className="text-[16px] leading-[1.25] text-[#666666]">
            {project.subtitle}
          </p>
        </div>
      </button>
    </motion.article>
  );
}
