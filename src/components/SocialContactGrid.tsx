import type { IconType } from 'react-icons';
import { FaEnvelope, FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa6';
import { CopyIcon } from 'lucide-animated';
import type { ContactChannel } from '../data/rorografo';
import { AnimatedIcon } from './AnimatedIcon';
import { tiltIn, tiltOut } from '../lib/tilt';

interface SocialContactGridProps {
  channels: ContactChannel[];
  copiedChannelId: string | null;
  onCopy: (id: string, value: string) => void;
}

const CHANNEL_ICONS: Record<string, IconType> = {
  whatsapp: FaWhatsapp,
  correo: FaEnvelope,
  instagram: FaInstagram,
  facebook: FaFacebookF,
  tiktok: FaTiktok,
};

export function SocialContactGrid({
  channels,
  copiedChannelId,
  onCopy,
}: SocialContactGridProps) {
  return (
    <ul data-reveal-stagger data-cards className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {channels.map((channel) => {
        const BrandIcon = CHANNEL_ICONS[channel.id];
        const copied = copiedChannelId === channel.id;

        return (
          <li key={channel.id}>
            <div
              data-tilt
              onMouseEnter={(event) => tiltIn(event.currentTarget)}
              onMouseLeave={(event) => tiltOut(event.currentTarget)}
              className="flex h-full flex-col gap-4 rounded-[12px] border border-white/20 bg-fog/70 p-4"
            >
              <div className="flex items-center gap-3 text-ink">
                <BrandIcon aria-hidden="true" className="h-7 w-7 shrink-0" />
                <span className="text-[12px] leading-[1.2] text-graphite">{channel.label}</span>
              </div>

              <a
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                title={channel.value}
                className="block truncate text-[24px] leading-[1.15] text-ink underline-offset-4 tabular-nums hover:underline"
              >
                {channel.value}
              </a>

              <div>
                <button
                  type="button"
                  onClick={() => onCopy(channel.id, channel.copyValue)}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[8px] border border-fog bg-paper px-4 py-3 text-[16px] leading-[1.25] text-ink transition-colors duration-150 hover:border-ink"
                >
                  <AnimatedIcon icon={CopyIcon} size={16} />
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
