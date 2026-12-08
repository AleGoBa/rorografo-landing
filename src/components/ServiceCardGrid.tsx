import { useState } from 'react';
import {
  ArrowRightIcon,
  BoxesIcon,
  BriefcaseBusinessIcon,
  CoffeeIcon,
  FrameIcon,
  GraduationCapIcon,
  HeartIcon,
  KeyIcon,
  LayoutPanelTopIcon,
  PartyPopperIcon,
  PenToolIcon,
  PhoneIcon,
  UsersRoundIcon,
} from 'lucide-animated';
import type { ShowcaseProject } from '../data/rorografo';
import { AnimatedIcon } from './AnimatedIcon';
import { tiltIn, tiltOut } from '../lib/tilt';

interface ServiceCardGridProps {
  items: ShowcaseProject[];
  onSelect: (project: ShowcaseProject) => void;
}

const SERVICE_ICONS: Record<string, typeof ArrowRightIcon> = {
  'srv-logotipos': PenToolIcon,
  'srv-imagen-corporativa': BriefcaseBusinessIcon,
  'srv-material-promocional': BoxesIcon,
  'srv-banners-graficos': LayoutPanelTopIcon,
  'srv-bodas-aniversarios': HeartIcon,
  'srv-graduaciones': GraduationCapIcon,
  'srv-fiestas-familiares': PartyPopperIcon,
  'srv-formato-digital': PhoneIcon,
  'srv-tazas-termos': CoffeeIcon,
  'srv-playeras': UsersRoundIcon,
  'srv-placas-azulejos': FrameIcon,
  'srv-llaveros-otros': KeyIcon,
};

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
      <div className="flex h-full w-full items-end bg-mist p-4">
        <span className="text-[16px] leading-[1.25] text-ink">{title}</span>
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
    <div data-reveal-stagger data-cards className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => {
        const ServiceIcon = SERVICE_ICONS[item.id];
        return (
          <div key={item.id}>
            <article
              data-tilt
              onMouseEnter={(event) => tiltIn(event.currentTarget)}
              onMouseLeave={(event) => tiltOut(event.currentTarget)}
              className="h-full cursor-pointer rounded-[12px] border border-white/20 bg-fog/70 p-4"
            >
              <button
                type="button"
                onClick={() => onSelect(item)}
                aria-label={`Ver referencia de ${item.title}`}
                className="group flex h-full w-full cursor-pointer flex-col text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-mist">
                  <ServiceThumbnail src={item.image} alt={item.imageAlt} title={item.title} />
                </div>

                <div className="mt-5 flex flex-1 flex-col gap-3">
                  <div className="flex items-center gap-3 text-ink">
                    {ServiceIcon && <AnimatedIcon icon={ServiceIcon} size={24} />}
                    <h3 className="text-[18px] leading-[1.2] underline-offset-4 group-hover:underline">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[16px] leading-[1.25] text-graphite">{item.subtitle}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[16px] leading-[1.25] text-ink">
                    Ver referencia
                    <AnimatedIcon icon={ArrowRightIcon} size={16} />
                  </span>
                </div>
              </button>
            </article>
          </div>
        );
      })}
    </div>
  );
}
