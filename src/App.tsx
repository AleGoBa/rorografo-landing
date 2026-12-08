import { useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  FilePenLineIcon,
  MessageSquareIcon,
  ReceiptIcon,
  TruckIcon,
} from 'lucide-animated';
import { useGsapReveals } from './hooks/useGsapReveals';
import { tiltIn, tiltOut } from './lib/tilt';
import { useTheme } from './hooks/useTheme';
import { AnimatedIcon } from './components/AnimatedIcon';
import { HeroBento } from './components/HeroBento';
import InteractiveDotGrid from './components/InteractiveDotGrid';
import { Navbar } from './components/Navbar';
import { NumberedHeading } from './components/NumberedHeading';
import { ProjectLightbox } from './components/ProjectLightbox';
import { QuoteBuilder } from './components/QuoteBuilder';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServiceCardGrid } from './components/ServiceCardGrid';
import { SocialContactGrid } from './components/SocialContactGrid';
import { ReviewsMarquee } from './components/ReviewsMarquee';
import { GradientCta } from './components/GradientCta';
import { FooterFibers } from './components/FooterFibers';
import {
  BRAND,
  CONTACT_CHANNELS,
  DESIGN_SERVICE_CARDS,
  INVITATION_SERVICE_CARDS,
  SUBLIMATION_SERVICE_CARDS,
  WORKFLOW_STEPS,
  type ServiceCategory,
  type ShowcaseProject,
} from './data/rorografo';

// Transparent so the page color shows through. Ink dots on light, light dots on dark.
const PAGE_DOTS_LIGHT = {
  background: 'transparent',
  dot: '0,0,0',
  highlight: '0,0,0',
  baseAlpha: 0.22,
  peakAlpha: 0.75,
};
const PAGE_DOTS_DARK = {
  background: 'transparent',
  dot: '255,255,255',
  highlight: '255,255,255',
  baseAlpha: 0.16,
  peakAlpha: 0.8,
};
const PAGE_GRID = { spacing: 28, radius: 200, dotSize: 1.6, dotGrow: 1.6 };

const WORKFLOW_ICONS = [MessageSquareIcon, ReceiptIcon, FilePenLineIcon, TruckIcon];

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-[12px] leading-[1.2] uppercase text-graphite">{title}</h3>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="text-[16px] leading-[1.25] text-ink underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  const [activeProject, setActiveProject] = useState<ShowcaseProject | null>(null);
  const [quoteCategory, setQuoteCategory] = useState<ServiceCategory>('diseno');
  const [quoteNote, setQuoteNote] = useState('');
  const [copiedChannelId, setCopiedChannelId] = useState<string | null>(null);
  const { preference, resolved, choose } = useTheme();
  const rootRef = useRef<HTMLDivElement>(null);
  useGsapReveals(rootRef);

  const handleQuoteFromProject = (category: ServiceCategory, note: string) => {
    setQuoteCategory(category);
    setQuoteNote(note);
    const quoteEl = document.getElementById('cotizar');
    if (quoteEl) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      quoteEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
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
      <div id="inicio" ref={rootRef} className="min-h-screen text-ink">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
          <InteractiveDotGrid
            showLabel={false}
            colors={resolved === 'dark' ? PAGE_DOTS_DARK : PAGE_DOTS_LIGHT}
            {...PAGE_GRID}
            className="h-full min-h-0"
          />
        </div>
        <ScrollProgressBar />
        <Navbar theme={preference} onThemeChange={choose} />

        <main className="mx-auto max-w-[1200px] 2xl:max-w-[1440px] px-6 md:px-8">
          <HeroBento onSelectProject={setActiveProject} />
          <section aria-labelledby="resenas-titulo" id="resenas" className="scroll-mt-24">
            <h2
              id="resenas-titulo"
              data-reveal
              className="text-[24px] leading-[1.15] text-ink md:text-[40px] md:leading-[1.1]"
            >
              Reseñas
            </h2>
            <ReviewsMarquee />
          </section>

          {/* Chapter 1: Diseño */}
          <section id="diseno" className="scroll-mt-24 pt-16 md:pt-24">
            <NumberedHeading number={1} title="Diseño" />

            <div className="mt-6 flex max-w-[640px] flex-col gap-4 text-[18px] leading-[1.25] text-graphite">
              <p data-reveal>
                Con más de 16 años de experiencia, creo soluciones visuales para
                darle identidad y fuerza a tus ideas. Diseño logotipos, imagen
                corporativa, banners, trípticos, material promocional, tarjetas de
                presentación y más.
              </p>
              <p data-reveal>
                Cada proyecto se desarrolla con atención al detalle y de acuerdo
                con lo que tu marca necesita.
              </p>
            </div>

            <ServiceCardGrid items={DESIGN_SERVICE_CARDS} onSelect={setActiveProject} />
          </section>

          {/* Chapter 2: Invitaciones */}
          <section id="invitaciones" className="scroll-mt-24 pt-20 md:pt-32">
            <NumberedHeading number={2} title="Invitaciones" />

            <div className="mt-6 flex max-w-[640px] flex-col gap-4 text-[18px] leading-[1.25] text-graphite">
              <p data-reveal>
                Con más de 16 años de experiencia, diseño invitaciones para
                celebrar toda ocasión: aniversarios, bodas, graduaciones, fiestas
                y muchos momentos especiales.
              </p>
              <p data-reveal>
                Cada invitación se crea con atención a los detalles y un estilo
                pensado para reflejar la esencia de tu celebración.
              </p>
            </div>

            <ServiceCardGrid items={INVITATION_SERVICE_CARDS} onSelect={setActiveProject} />
          </section>

          {/* Chapter 3: Sublimación */}
          <section id="sublimacion" className="scroll-mt-24 pt-20 md:pt-32">
            <NumberedHeading number={3} title="Sublimación" />

            <div className="mt-6 flex max-w-[640px] flex-col gap-4 text-[18px] leading-[1.25] text-graphite">
              <p data-reveal>
                Combinamos experiencia en diseño y gráficos para transformar tus
                ideas en artículos personalizados. Creamos diseños para tazas,
                termos, llaveros, placas de aluminio, playeras, azulejos y otros
                productos sublimables.
              </p>
              <p data-reveal>
                Personalizamos artículos para uso personal, regalos, eventos o
                para representar a tu empresa. Cuéntanos qué tienes en mente y te
                ayudamos a darle forma.
              </p>
            </div>

            <ServiceCardGrid items={SUBLIMATION_SERVICE_CARDS} onSelect={setActiveProject} />
          </section>

          {/* Chapter 4: Proceso */}
          <section id="proceso" className="scroll-mt-24 pt-20 md:pt-32">
            <NumberedHeading number={4} title="Cómo trabajamos" />

            <p data-reveal className="mt-6 max-w-[640px] text-[18px] leading-[1.25] text-graphite">
              Atendemos proyectos locales y clientes en cualquier ciudad con un
              proceso directo, sin intermediarios y con seguimiento puntual desde
              la primera idea hasta la entrega final.
            </p>

            <ol
              data-reveal-stagger
              data-cards
              className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
            >
              {WORKFLOW_STEPS.map((step, index) => (
                <li key={step.number}>
                  <div
                    data-tilt
                    onMouseEnter={(event) => tiltIn(event.currentTarget)}
                    onMouseLeave={(event) => tiltOut(event.currentTarget)}
                    className="flex h-full flex-col gap-4 rounded-[12px] border border-white/20 bg-fog/70 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <AnimatedIcon
                        icon={WORKFLOW_ICONS[index]}
                        size={28}
                        className="text-ink"
                      />
                      <span
                        data-count-to={index + 1}
                        data-count-pad="2"
                        className="text-[12px] leading-[1.2] text-graphite tabular-nums"
                      >
                        00
                      </span>
                    </div>
                    <h3 className="text-[18px] leading-[1.2] text-ink">{step.title}</h3>
                    <p className="text-[16px] leading-[1.25] text-graphite">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Chapter 5: Contacto */}
          <section id="contacto" className="scroll-mt-24 pt-20 md:pt-32">
            <NumberedHeading number={5} title="Contacto y redes" />

            <p data-reveal className="mt-6 max-w-[640px] text-[18px] leading-[1.25] text-graphite">
              ¿Tienes una idea o un proyecto en mente? Escríbeme directamente o
              conoce más de mi trabajo en cualquiera de estos medios:
            </p>

            <SocialContactGrid
              channels={CONTACT_CHANNELS}
              copiedChannelId={copiedChannelId}
              onCopy={handleCopyChannel}
            />
          </section>

          {/* Chapter 6: Cotizar */}
          <section id="cotizar" className="scroll-mt-24 pt-24 md:pt-36">
            <NumberedHeading number={6} title="Prepara tu cotización" />

            <p data-reveal className="mt-6 max-w-[640px] text-[18px] leading-[1.25] text-graphite">
              Arma tu solicitud en segundos seleccionando el servicio y los
              detalles clave, y envíala lista por WhatsApp o correo.
            </p>

            <div>
              <QuoteBuilder
                selectedCategory={quoteCategory}
                prefilledNote={quoteNote}
                onCategoryChange={setQuoteCategory}
              />
            </div>
          </section>
        </main>

        <footer className="relative isolate mt-32 overflow-hidden border-t border-fog bg-paper">
          <FooterFibers theme={resolved} />
          <div className="mx-auto flex max-w-[1200px] 2xl:max-w-[1440px] flex-col gap-20 px-6 py-16 md:px-8">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND.logo}
                  alt="Logotipo de Rorografo"
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-[8px] object-cover"
                />
                <span className="text-[18px] leading-[1.25] text-ink">{BRAND.name}</span>
              </div>
              <GradientCta href="#cotizar">Solicitar cotización</GradientCta>
            </div>

            <div className="flex flex-col gap-12 rounded-[12px] border border-white/20 bg-fog/[0.36] p-6 md:p-10">
              <div className="grid grid-cols-2 gap-x-10 gap-y-12 md:grid-cols-4">
                <FooterColumn
                  title="Servicios"
                  links={[
                    { label: 'Diseño', href: '#diseno' },
                    { label: 'Invitaciones', href: '#invitaciones' },
                    { label: 'Sublimación', href: '#sublimacion' },
                  ]}
                />
                <FooterColumn
                  title="Estudio"
                  links={[
                    { label: 'Cómo trabajamos', href: '#proceso' },
                    { label: 'Reseñas', href: '#resenas' },
                    { label: 'Cotizar', href: '#cotizar' },
                  ]}
                />
                <FooterColumn
                  title="Contacto"
                  links={[
                    { label: `WhatsApp ${BRAND.whatsappDisplay}`, href: `https://wa.me/${BRAND.whatsappNumber}`, external: true },
                    { label: BRAND.email, href: `mailto:${BRAND.email}` },
                  ]}
                />
                <FooterColumn
                  title="Redes"
                  links={CONTACT_CHANNELS.filter((channel) => channel.external && channel.id !== 'whatsapp').map(
                    (channel) => ({ label: channel.label, href: channel.href, external: true })
                  )}
                />
              </div>

              <p className="border-t border-fog pt-8 text-[12px] leading-[1.2] text-graphite">
                © {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.
              </p>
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
