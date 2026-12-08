import { useState } from 'react';
import { motion } from 'motion/react';
import type { ShowcaseProject } from '../data/rorografo';

interface ServiceCardGridProps {
  items: ShowcaseProject[];
  onSelect: (project: ShowcaseProject) => void;
}

function ServiceThumbnail({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-end bg-[#f2f2f2] p-4">
        <span className="text-[16px] leading-[1.25] text-[#1a1a1a]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
    />
  );
}

export function ServiceCardGrid({ items, onSelect }: ServiceCardGridProps) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <motion.article
          key={item.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.45,
            delay: index * 0.06,
            ease: [0.16, 1, 0.3, 1],
          }}
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.985 }}
        >
          <button
            type="button"
            onClick={() => onSelect(item)}
            aria-label={`Ver referencia de ${item.title}`}
            className="group flex h-full w-full cursor-pointer flex-col text-left"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#f2f2f2]">
              <ServiceThumbnail
                src={item.image}
                alt={item.imageAlt}
                title={item.title}
              />
            </div>

            <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
              <div>
                <h3 className="text-[16px] leading-[1.25] text-[#1a1a1a] underline-offset-4 group-hover:underline">
                  {item.title}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.25] text-[#666666]">
                  {item.subtitle}
                </p>
              </div>

              <span className="inline-flex items-center gap-1 text-[12px] leading-[1.2] text-[#999999] transition-colors duration-200 group-hover:text-[#1a1a1a]">
                <span>Ver referencia</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </div>
          </button>
        </motion.article>
      ))}
    </div>
  );
}
