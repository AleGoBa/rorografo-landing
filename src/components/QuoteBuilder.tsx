import { CopyIcon, SendIcon } from 'lucide-animated';
import { AnimatedIcon } from './AnimatedIcon';
import { GradientCta } from './GradientCta';
import { useEffect, useState } from 'react';
import {
  BRAND,
  QUOTE_OPTIONS,
  type ServiceCategory,
} from '../data/rorografo';

interface QuoteBuilderProps {
  selectedCategory: ServiceCategory;
  prefilledNote: string;
  onCategoryChange: (category: ServiceCategory) => void;
}

const CATEGORIES: ServiceCategory[] = ['diseno', 'invitaciones', 'sublimacion'];

export function QuoteBuilder({
  selectedCategory,
  prefilledNote,
  onCategoryChange,
}: QuoteBuilderProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([
    QUOTE_OPTIONS[selectedCategory].items[0],
  ]);
  const [clientName, setClientName] = useState('');
  const [city, setCity] = useState('');
  const [quantityOrDate, setQuantityOrDate] = useState('');
  const [notes, setNotes] = useState(prefilledNote);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedItems([QUOTE_OPTIONS[selectedCategory].items[0]]);
  }, [selectedCategory]);

  useEffect(() => {
    if (prefilledNote) {
      setNotes(prefilledNote);
    }
  }, [prefilledNote]);

  const toggleItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item)
        ? prev.length > 1
          ? prev.filter((existing) => existing !== item)
          : prev
        : [...prev, item]
    );
  };

  const categoryLabel = QUOTE_OPTIONS[selectedCategory].label;

  const messageLines = [
    `Hola Rorografo, quiero solicitar una cotización de ${categoryLabel}.`,
    clientName.trim() ? `Nombre: ${clientName.trim()}` : null,
    city.trim() ? `Ciudad / Estado: ${city.trim()}` : null,
    selectedItems.length > 0 ? `Artículos / piezas: ${selectedItems.join(', ')}` : null,
    quantityOrDate.trim() ? `Cantidad o fecha estimada: ${quantityOrDate.trim()}` : null,
    notes.trim() ? `Detalles: ${notes.trim()}` : null,
  ].filter(Boolean);

  const formattedMessage = messageLines.join('\n');
  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    formattedMessage
  )}`;
  const emailUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Cotización — ${categoryLabel}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-10 grid grid-cols-1 gap-8 rounded-[12px] bg-mist p-6 md:p-8 lg:grid-cols-12">
      {/* Left: Configuration & Form */}
      <div data-reveal-stagger className="flex flex-col gap-6 lg:col-span-7">
        <div className="flex flex-col gap-3">
          <span className="text-[12px] leading-[1.2] text-graphite">
            Servicio principal
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Servicio principal">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  aria-pressed={active}
                  className={`cursor-pointer whitespace-nowrap rounded-[8px] px-4 py-3 text-[16px] leading-[1.25] transition-colors duration-150 ${
                    active
                      ? 'bg-solid text-on-solid'
                      : 'border border-fog bg-paper text-ink hover:border-ink'
                  }`}
                >
                  {QUOTE_OPTIONS[category].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-[12px] leading-[1.2] text-graphite">
            ¿Qué te gustaría cotizar?
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Piezas a cotizar">
            {QUOTE_OPTIONS[selectedCategory].items.map((item) => {
              const active = selectedItems.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleItem(item)}
                  aria-pressed={active}
                  className={`cursor-pointer whitespace-nowrap rounded-[8px] px-4 py-3 text-[16px] leading-[1.25] transition-colors duration-150 ${
                    active
                      ? 'bg-solid text-on-solid'
                      : 'border border-fog bg-paper text-ink hover:border-ink'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="text-[12px] leading-[1.2] text-graphite">Tu nombre</span>
            <input
              type="text"
              value={clientName}
              onChange={(event) => setClientName(event.target.value)}
              placeholder="Ej. Laura Méndez"
              className="w-full rounded-[8px] border border-field bg-paper px-3 py-3 text-[16px] leading-[1.25] text-ink placeholder:text-graphite transition-colors duration-150 focus:border-ink focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-[12px] leading-[1.2] text-graphite">
              Ciudad o estado
            </span>
            <input
              type="text"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Ej. Guadalajara, CDMX"
              className="w-full rounded-[8px] border border-field bg-paper px-3 py-3 text-[16px] leading-[1.25] text-ink placeholder:text-graphite transition-colors duration-150 focus:border-ink focus:outline-none"
            />
          </label>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-[12px] leading-[1.2] text-graphite">
            Cantidad o fecha objetivo
          </span>
          <input
            type="text"
            value={quantityOrDate}
            onChange={(event) => setQuantityOrDate(event.target.value)}
            placeholder="Ej. 30 piezas / noviembre"
            className="w-full rounded-[8px] border border-field bg-paper px-3 py-3 text-[16px] leading-[1.25] text-ink placeholder:text-graphite transition-colors duration-150 focus:border-ink focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-[12px] leading-[1.2] text-graphite">
            Cuéntanos brevemente tu idea
          </span>
          <textarea
            rows={3}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Describe colores, estilo, si ya cuentas con logotipo o cualquier detalle importante."
            className="w-full resize-y rounded-[8px] border border-field bg-paper px-3 py-3 text-[16px] leading-[1.25] text-ink placeholder:text-graphite transition-colors duration-150 focus:border-ink focus:outline-none"
          />
        </label>
      </div>

      {/* Right: Live Message Preview & Direct Send Actions */}
      <div data-reveal-stagger className="flex flex-col justify-between gap-6 rounded-[12px] border border-white/20 bg-fog/70 p-6 lg:col-span-5">
        <div>
          <p className="text-[12px] leading-[1.2] text-graphite">
            Resumen listo para enviar
          </p>
          <p className="mt-4 whitespace-pre-line text-[16px] leading-[1.25] text-ink">
            {formattedMessage}
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <GradientCta
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            icon={SendIcon}
            className="w-full"
          >
            Enviar por WhatsApp
          </GradientCta>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={emailUrl}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-fog bg-paper px-4 py-3 text-[16px] leading-[1.25] text-ink transition-colors duration-150 hover:border-ink"
            >
              Enviar por correo
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[8px] border border-fog bg-paper px-4 py-3 text-[16px] leading-[1.25] text-ink transition-colors duration-150 hover:border-ink"
            >
              <AnimatedIcon icon={CopyIcon} size={16} />
              {copied ? 'Copiado' : 'Copiar resumen'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
