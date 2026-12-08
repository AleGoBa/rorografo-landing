import { ArrowRightIcon, CoffeeIcon, HeartIcon, PenToolIcon } from 'lucide-animated';
import { SHOWCASE_PROJECTS, type ShowcaseProject } from '../data/rorografo';
import { AnimatedIcon } from './AnimatedIcon';
import { GradientCta } from './GradientCta';

interface HeroBentoProps {
  onSelectProject: (project: ShowcaseProject) => void;
}

interface CategoryTile {
  chapterId: string;
  label: string;
  detail: string;
  icon: typeof ArrowRightIcon;
  project: ShowcaseProject;
}

function projectById(id: string): ShowcaseProject {
  const project = SHOWCASE_PROJECTS.find((item) => item.id === id);
  if (!project) throw new Error(`Unknown showcase project: ${id}`);
  return project;
}

const FEATURED = projectById('identidad-corporativa');

const CATEGORY_TILES: CategoryTile[] = [
  {
    chapterId: 'diseno',
    label: 'Diseño',
    detail: 'Logotipos, imagen corporativa y material impreso',
    icon: PenToolIcon,
    project: projectById('material-promocional'),
  },
  {
    chapterId: 'invitaciones',
    label: 'Invitaciones',
    detail: 'Bodas, graduaciones, fiestas y formato digital',
    icon: HeartIcon,
    project: projectById('invitaciones-boda'),
  },
  {
    chapterId: 'sublimacion',
    label: 'Sublimación',
    detail: 'Tazas, termos, playeras, placas y llaveros',
    icon: CoffeeIcon,
    project: projectById('sublimacion-tazas-termos'),
  },
];

export function HeroBento({ onSelectProject }: HeroBentoProps) {
  return (
    <section aria-label="Portafolio principal" className="pt-6 pb-16 md:pt-10 md:pb-24">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <button
          type="button"
          data-bento-item
          onClick={() => onSelectProject(FEATURED)}
          aria-label={`Abrir detalles de ${FEATURED.title}`}
          className="group relative min-h-[320px] cursor-pointer overflow-hidden rounded-[12px] bg-fog text-left lg:col-span-8 lg:min-h-[480px]"
        >
          <img
            src={FEATURED.image}
            alt={FEATURED.imageAlt}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
            <span
              data-reveal
              className="block max-w-[560px] text-[24px] leading-[1.1] text-white md:text-[40px] [text-wrap:balance]"
            >
              Soluciones visuales para darle identidad y fuerza a tus ideas.
            </span>
            <span className="mt-4 inline-flex items-center gap-2 text-[16px] leading-[1.25] text-white/90">
              Ver muestra de diseño
              <AnimatedIcon icon={ArrowRightIcon} size={16} />
            </span>
          </div>
        </button>

        <div className="flex flex-col justify-between gap-10 lg:col-span-4">
          <div>
            <h1 data-reveal className="text-[40px] leading-[1.1] text-ink">Rorografo</h1>
            <p data-reveal className="mt-4 text-[18px] leading-[1.25] text-graphite">
              Diseño gráfico, invitaciones y sublimación con más de 16 años de experiencia.
            </p>
            <GradientCta href="#cotizar" className="mt-8" entrance>
              Solicitar cotización
            </GradientCta>
          </div>

          <div data-bento-item className="grid grid-cols-2 gap-6">
            <div>
              <p data-count-to="16" data-count-suffix="+" className="text-[64px] leading-[1] text-ink tabular-nums">0+</p>
              <p className="mt-2 text-[16px] leading-[1.25] text-graphite">
                Años de experiencia en diseño e impresión
              </p>
            </div>
            <div>
              <p className="text-[24px] leading-[1.15] text-ink">Local y a distancia</p>
              <p className="mt-2 text-[16px] leading-[1.25] text-graphite">
                Archivos digitales y envíos a todo México
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        {CATEGORY_TILES.map((tile) => (
          <a
            key={tile.chapterId}
            data-bento-item
            href={`#${tile.chapterId}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-[12px] bg-fog"
          >
            <img
              src={tile.project.image}
              alt={tile.project.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 md:p-6">
              <span className="inline-flex items-center gap-3 text-white">
                <AnimatedIcon icon={tile.icon} size={22} />
                <span className="text-[24px] leading-[1.15]">{tile.label}</span>
              </span>
              <span className="text-[16px] leading-[1.25] text-white/85">{tile.detail}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
