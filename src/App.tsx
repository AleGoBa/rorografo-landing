import { useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { CaseStudyCard } from './components/CaseStudyCard';
import { HeroBento } from './components/HeroBento';
import { Navbar } from './components/Navbar';
import { NumberedHeading } from './components/NumberedHeading';
import { ProjectLightbox } from './components/ProjectLightbox';
import { QuoteBuilder } from './components/QuoteBuilder';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServiceCardGrid } from './components/ServiceCardGrid';
import { SocialContactGrid } from './components/SocialContactGrid';
import {
  BRAND,
  CHAPTERS,
  CONTACT_CHANNELS,
  DESIGN_SERVICE_CARDS,
  INVITATION_SERVICE_CARDS,
  SHOWCASE_PROJECTS,
  SUBLIMATION_SERVICE_CARDS,
  WORKFLOW_STEPS,
  type ServiceCategory,
  type ShowcaseProject,
} from './data/rorografo';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [activeProject, setActiveProject] = useState<ShowcaseProject | null>(null);
  const [quoteCategory, setQuoteCategory] = useState<ServiceCategory>('diseno');
  const [quoteNote, setQuoteNote] = useState('');
  const [copiedChannelId, setCopiedChannelId] = useState<string | null>(null);

  const designProjects = SHOWCASE_PROJECTS.filter((p) => p.category === 'diseno');
  const invitationProjects = SHOWCASE_PROJECTS.filter(
    (p) => p.category === 'invitaciones'
  );
  const sublimationProjects = SHOWCASE_PROJECTS.filter(
    (p) => p.category === 'sublimacion'
  );

  const handleQuoteFromProject = (category: ServiceCategory, note: string) => {
    setQuoteCategory(category);
    setQuoteNote(note);
    const quoteEl = document.getElementById('cotizar');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyChannel = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedChannelId(id);
      window.setTimeout(() => {
        setCopiedChannelId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      setCopiedChannelId(null);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="inicio" className="min-h-screen bg-[#ffffff] text-[#1a1a1a]">
        <ScrollProgressBar />
        <Navbar />

        <main className="mx-auto max-w-[1200px] px-6 md:px-8">
          <HeroBento onSelectProject={setActiveProject} />

          {/* Chapter 1: Diseño */}
          <section id="diseno" className="scroll-mt-24 pt-16 md:pt-24">
            <NumberedHeading number={1} title="Diseño" />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_EDITORIAL }}
              className="mt-6 flex max-w-[640px] flex-col gap-4 text-[18px] leading-[1.25] text-[#666666]"
            >
              <p>
                Con más de 16 años de experiencia, creo soluciones visuales para
                darle identidad y fuerza a tus ideas. Diseño logotipos, imagen
                corporativa, banners, trípticos, material promocional, tarjetas de
                presentación y más.
              </p>
              <p>
                Cada proyecto se desarrolla con atención al detalle y de acuerdo
                con lo que tu marca necesita.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {designProjects.map((project, index) => (
                <CaseStudyCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setActiveProject}
                />
              ))}
            </div>

            <div className="mt-16">
              <p className="text-[12px] leading-[1.2] text-[#999999]">
                Qué podemos diseñar para tu marca
              </p>
              <ServiceCardGrid
                items={DESIGN_SERVICE_CARDS}
                onSelect={setActiveProject}
              />
            </div>
          </section>

          {/* Chapter 2: Invitaciones */}
          <section id="invitaciones" className="scroll-mt-24 pt-20 md:pt-32">
            <NumberedHeading number={2} title="Invitaciones" />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_EDITORIAL }}
              className="mt-6 flex max-w-[640px] flex-col gap-4 text-[18px] leading-[1.25] text-[#666666]"
            >
              <p>
                Con más de 16 años de experiencia, diseño invitaciones para
                celebrar toda ocasión: aniversarios, bodas, graduaciones, fiestas
                y muchos momentos especiales.
              </p>
              <p>
                Cada invitación se crea con atención a los detalles y un estilo
                pensado para reflejar la esencia de tu celebración.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {invitationProjects.map((project, index) => (
                <CaseStudyCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setActiveProject}
                />
              ))}
            </div>

            <div className="mt-16">
              <p className="text-[12px] leading-[1.2] text-[#999999]">
                Ocasiones y formatos disponibles
              </p>
              <ServiceCardGrid
                items={INVITATION_SERVICE_CARDS}
                onSelect={setActiveProject}
              />
            </div>
          </section>

          {/* Chapter 3: Sublimación */}
          <section id="sublimacion" className="scroll-mt-24 pt-20 md:pt-32">
            <NumberedHeading number={3} title="Sublimación" />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_EDITORIAL }}
              className="mt-6 flex max-w-[640px] flex-col gap-4 text-[18px] leading-[1.25] text-[#666666]"
            >
              <p>
                Combinamos experiencia en diseño y gráficos para transformar tus
                ideas en artículos personalizados. Creamos diseños para tazas,
                termos, llaveros, placas de aluminio, playeras, azulejos y otros
                productos sublimables.
              </p>
              <p>
                Personalizamos artículos para uso personal, regalos, eventos o
                para representar a tu empresa. Cuéntanos qué tienes en mente y te
                ayudamos a darle forma.
              </p>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {sublimationProjects.map((project, index) => (
                <CaseStudyCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setActiveProject}
                />
              ))}
            </div>

            <div className="mt-16">
              <p className="text-[12px] leading-[1.2] text-[#999999]">
                Artículos sublimables con referencia visual
              </p>
              <ServiceCardGrid
                items={SUBLIMATION_SERVICE_CARDS}
                onSelect={setActiveProject}
              />
            </div>
          </section>

          {/* Chapter 4: Proceso y alcance */}
          <section id="proceso" className="scroll-mt-24 pt-20 md:pt-32">
            <NumberedHeading number={4} title="Cómo trabajamos" />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-[640px] text-[18px] leading-[1.25] text-[#666666]"
            >
              Atendemos proyectos locales y clientes en cualquier ciudad con un
              proceso directo, sin intermediarios y con seguimiento puntual desde
              la primera idea hasta la entrega final.
            </motion.p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.07,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between rounded-[12px] bg-[#f2f2f2] p-6 transition-colors duration-200 hover:bg-[#e6e6e6]"
                >
                  <span className="text-[40px] leading-[1.1] text-[#1a1a1a] tabular-nums">
                    {step.number}
                  </span>

                  <div className="mt-8">
                    <h3 className="text-[18px] leading-[1.2] text-[#1a1a1a]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[16px] leading-[1.25] text-[#666666]">
                      {step.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Chapter 5: Contacto y redes */}
          <section id="contacto" className="scroll-mt-24 pt-20 md:pt-32">
            <NumberedHeading number={5} title="Contacto y redes" />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-[640px] text-[18px] leading-[1.25] text-[#666666]"
            >
              ¿Tienes una idea o un proyecto en mente? Escríbeme directamente o
              conoce más de mi trabajo en cualquiera de estos medios:
            </motion.p>

            <SocialContactGrid
              channels={CONTACT_CHANNELS}
              copiedChannelId={copiedChannelId}
              onCopy={handleCopyChannel}
            />
          </section>

          {/* Chapter 6: Prepara tu cotización */}
          <section id="cotizar" className="scroll-mt-24 pt-24 md:pt-36">
            <NumberedHeading number={6} title="Prepara tu cotización" />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-[640px] text-[18px] leading-[1.25] text-[#666666]"
            >
              Arma tu solicitud en segundos seleccionando el servicio y los
              detalles clave, y envíala lista por WhatsApp o correo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            >
              <QuoteBuilder
                selectedCategory={quoteCategory}
                prefilledNote={quoteNote}
                onCategoryChange={setQuoteCategory}
              />
            </motion.div>
          </section>
        </main>

        <footer className="mt-24 bg-[#ffffff] pb-16 pt-12">
          <div className="mx-auto max-w-[1200px] px-6 md:px-8">
            <div className="flex flex-col justify-between gap-8 border-t border-[#e6e6e6] pt-8 md:flex-row md:items-end">
              <div className="flex flex-col gap-2">
                <span className="text-[18px] leading-[1.25] text-[#1a1a1a]">
                  {BRAND.name}
                </span>
                <span className="text-[16px] leading-[1.25] text-[#666666]">
                  {BRAND.disciplines}
                </span>
                <span className="text-[16px] leading-[1.25] text-[#666666]">
                  {BRAND.experience}
                </span>
              </div>

              <nav
                aria-label="Enlaces del pie de página"
                className="flex flex-wrap gap-6"
              >
                {CHAPTERS.map((chapter) => (
                  <a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    className="whitespace-nowrap text-[16px] leading-[1.25] text-[#666666] underline-offset-4 transition-colors duration-150 hover:text-[#1a1a1a] hover:underline"
                  >
                    {chapter.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </footer>

        <ProjectLightbox
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onQuoteCategory={handleQuoteFromProject}
        />
      </div>
    </MotionConfig>
  );
}
