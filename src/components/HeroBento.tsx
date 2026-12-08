import { useState } from 'react';
import { motion } from 'motion/react';
import {
  BENTO_SPOTLIGHTS,
  BRAND,
  SHOWCASE_PROJECTS,
  type ShowcaseProject,
} from '../data/rorografo';

interface HeroBentoProps {
  onSelectProject: (project: ShowcaseProject) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

function BentoImage({
  src,
  alt,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-end bg-[#262626] p-6">
        <span className="text-[18px] leading-[1.25] text-[#ffffff]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
    />
  );
}

export function HeroBento({ onSelectProject }: HeroBentoProps) {
  const designHero = SHOWCASE_PROJECTS[0];
  const invitationHero = SHOWCASE_PROJECTS[2];
  const mugsHero = SHOWCASE_PROJECTS[4];
  const apparelHero = SHOWCASE_PROJECTS[5];

  return (
    <section aria-label="Portafolio principal" className="pt-6 pb-16 md:pt-8 md:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
        className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center"
      >
        <div className="flex items-center gap-3">
          <p className="text-[16px] leading-[1.25] text-[#666666]">
            <span>Diseño</span>
            <span aria-hidden="true"> · </span>
            <span>Invitaciones</span>
            <span aria-hidden="true"> · </span>
            <span>Sublimación</span>
            <span aria-hidden="true"> · </span>
            <span>Haz clic en cualquier bloque para explorar</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#cotizar"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#262626] px-4 py-3 text-[16px] leading-[1.25] text-[#ffffff] transition-opacity duration-150 hover:opacity-85"
          >
            Solicitar cotización
          </a>
          <a
            href="#diseno"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[#e6e6e6] bg-[#ffffff] px-4 py-3 text-[16px] leading-[1.25] text-[#1a1a1a] transition-colors duration-150 hover:border-[#1a1a1a]"
          >
            Ver capítulos
          </a>
        </div>
      </motion.div>

      {/* Asymmetric Editorial Bento Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
        {/* Left Column: Brand Mark + Tall Vertical Invitations Tile */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04, ease: EASE_EDITORIAL }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectProject(BENTO_SPOTLIGHTS.marca)}
            aria-label="Abrir detalles de Rorografo"
            className="group flex min-h-[210px] cursor-pointer flex-col justify-between rounded-[12px] bg-[#f2f2f2] p-6 text-left transition-colors duration-200 hover:bg-[#e6e6e6]"
          >
            <div className="flex items-start justify-between gap-4">
              <img
                src={BRAND.logo}
                alt="Logotipo de Rorografo"
                referrerPolicy="no-referrer"
                className="h-14 w-14 rounded-[12px] object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <span className="text-[12px] leading-[1.2] text-[#666666]">
                Estudio
              </span>
            </div>

            <div className="mt-6">
              <h1 className="text-[24px] leading-[1.15] text-[#1a1a1a]">
                {BRAND.name}
              </h1>
              <p className="mt-2 text-[16px] leading-[1.25] text-[#666666]">
                Diseño gráfico, invitaciones y sublimación.
              </p>
            </div>
          </motion.button>

          <motion.button
            type="button"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_EDITORIAL }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectProject(invitationHero)}
            aria-label={`Abrir detalles de ${invitationHero.title}`}
            className="group relative min-h-[300px] flex-1 cursor-pointer overflow-hidden rounded-[12px] bg-[#f2f2f2] text-left"
          >
            <BentoImage
              src={invitationHero.image}
              alt={invitationHero.imageAlt}
              fallbackTitle={invitationHero.title}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300 group-hover:opacity-95"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
              <span className="text-[12px] leading-[1.2] text-[#ffffff]/80">
                Invitaciones
              </span>
              <span className="text-[24px] leading-[1.15] text-[#ffffff]">
                Para celebrar toda ocasión
              </span>
            </div>
          </motion.button>
        </div>

        {/* Right Area: Wide Hero + Metrics on Top; 3 Balanced Tiles on Bottom */}
        <div className="flex flex-col gap-4 lg:col-span-9">
          {/* Top Row */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_EDITORIAL }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectProject(designHero)}
              aria-label={`Abrir detalles de ${designHero.title}`}
              className="group relative min-h-[300px] cursor-pointer overflow-hidden rounded-[12px] bg-[#262626] text-left lg:col-span-8 lg:min-h-[340px]"
            >
              <BentoImage
                src={designHero.image}
                alt={designHero.imageAlt}
                fallbackTitle={designHero.title}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"
              />
              <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
                <span className="text-[12px] leading-[1.2] text-[#ffffff]/85">
                  Diseño · Identidad corporativa
                </span>

                <div className="max-w-[540px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                  <p className="text-[24px] leading-[1.12] text-[#ffffff] md:text-[40px] md:leading-[1.08] [text-wrap:balance]">
                    Soluciones visuales para darle identidad y fuerza a tus ideas.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[16px] leading-[1.25] text-[#ffffff]/90">
                    <span className="underline-offset-4 group-hover:underline">
                      Ver muestra de diseño
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1.5"
                    >
                      →
                    </span>
                  </span>
                </div>
              </div>
            </motion.button>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE_EDITORIAL }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectProject(BENTO_SPOTLIGHTS.trayectoria)}
              aria-label="Abrir detalles de experiencia y envíos nacionales"
              className="group flex min-h-[240px] cursor-pointer flex-col justify-between rounded-[12px] bg-[#f2f2f2] p-6 text-left transition-colors duration-200 hover:bg-[#e6e6e6] lg:col-span-4 lg:min-h-[340px]"
            >
              <div>
                <p className="text-[64px] leading-[1] text-[#1a1a1a] tabular-nums transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                  16+
                </p>
                <p className="mt-2 text-[16px] leading-[1.25] text-[#666666]">
                  Años de experiencia en diseño e impresión
                </p>
              </div>

              <div className="mt-8 border-t border-[#e6e6e6] pt-6">
                <p className="text-[24px] leading-[1.15] text-[#1a1a1a]">
                  Local y a distancia
                </p>
                <p className="mt-2 text-[16px] leading-[1.25] text-[#666666]">
                  Archivos digitales y envíos a todo México
                </p>
              </div>
            </motion.button>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE_EDITORIAL }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectProject(BENTO_SPOTLIGHTS.cotizar)}
              aria-label="Abrir detalles para cotizar un proyecto"
              className="group flex min-h-[210px] cursor-pointer flex-col justify-between rounded-[12px] bg-[#f2f2f2] p-6 text-left transition-colors duration-200 hover:bg-[#e6e6e6] sm:col-span-2 lg:col-span-5"
            >
              <span className="text-[12px] leading-[1.2] text-[#666666]">
                Atención directa
              </span>

              <p className="my-4 text-[24px] leading-[1.15] text-[#1a1a1a] [text-wrap:balance]">
                Cuéntanos qué tienes en mente y te ayudamos a darle forma.
              </p>

              <span className="inline-flex items-center gap-2 text-[16px] leading-[1.25] text-[#1a1a1a]">
                <span className="underline-offset-4 group-hover:underline">
                  Ver opciones de cotización
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1.5"
                >
                  →
                </span>
              </span>
            </motion.button>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: EASE_EDITORIAL }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectProject(mugsHero)}
              aria-label={`Abrir detalles de ${mugsHero.title}`}
              className="group relative min-h-[210px] cursor-pointer overflow-hidden rounded-[12px] bg-[#f2f2f2] text-left lg:col-span-3"
            >
              <BentoImage
                src={mugsHero.image}
                alt={mugsHero.imageAlt}
                fallbackTitle={mugsHero.title}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                <span className="text-[12px] leading-[1.2] text-[#ffffff]/80">
                  Sublimación
                </span>
                <span className="text-[18px] leading-[1.2] text-[#ffffff]">
                  Tazas y termos
                </span>
              </div>
            </motion.button>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_EDITORIAL }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectProject(apparelHero)}
              aria-label={`Abrir detalles de ${apparelHero.title}`}
              className="group relative min-h-[210px] cursor-pointer overflow-hidden rounded-[12px] bg-[#f2f2f2] text-left lg:col-span-4"
            >
              <BentoImage
                src={apparelHero.image}
                alt={apparelHero.imageAlt}
                fallbackTitle={apparelHero.title}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                <span className="text-[12px] leading-[1.2] text-[#ffffff]/80">
                  Personalización
                </span>
                <span className="text-[18px] leading-[1.2] text-[#ffffff]">
                  Playeras, placas y llaveros
                </span>
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
