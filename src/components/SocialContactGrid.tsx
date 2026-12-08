import { motion } from 'motion/react';
import type { ContactChannel } from '../data/rorografo';

interface SocialContactGridProps {
  channels: ContactChannel[];
  copiedChannelId: string | null;
  onCopy: (id: string, value: string) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

function ChannelIcon({ id }: { id: string }) {
  switch (id) {
    case 'whatsapp':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20.5 11.8C20.5 16.6 16.6 20.5 11.8 20.5C10.3 20.5 8.8 20.1 7.6 19.4L3.5 20.5L4.6 16.5C3.8 15.2 3.3 13.6 3.3 11.8C3.3 7 7.2 3.1 12 3.1C16.7 3.1 20.5 7 20.5 11.8Z"
            stroke="#1a1a1a"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.3 8.9C9.1 8.4 8.9 8.4 8.6 8.4C8.4 8.4 8.1 8.4 7.9 8.7C7.6 9 7 9.6 7 10.8C7 12 7.9 13.2 8 13.4C8.2 13.6 9.8 16.2 12.4 17.2C14.5 18 14.9 17.8 15.4 17.8C15.9 17.7 16.9 17.1 17.1 16.5C17.3 15.9 17.3 15.4 17.2 15.3C17.1 15.1 16.9 15 16.6 14.9C16.3 14.7 14.8 14 14.5 13.9C14.2 13.8 14 13.7 13.8 14C13.6 14.3 13.1 14.9 12.9 15.1C12.7 15.3 12.5 15.3 12.2 15.2C11.9 15 10.9 14.7 9.8 13.7C8.9 12.9 8.3 12 8.2 11.7C8 11.4 8.2 11.2 8.3 11.1C8.5 10.9 8.6 10.7 8.8 10.5C8.9 10.3 9 10.2 9.1 10C9.2 9.8 9.1 9.6 9.1 9.4C9 9.3 9.4 9.2 9.3 8.9Z"
            fill="#1a1a1a"
          />
        </svg>
      );
    case 'correo':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="2.5"
            stroke="#1a1a1a"
            strokeWidth="1.6"
          />
          <path
            d="M4 7L12 13L20 7"
            stroke="#1a1a1a"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="4.5"
            stroke="#1a1a1a"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="4" stroke="#1a1a1a" strokeWidth="1.6" />
          <circle cx="17.2" cy="6.8" r="1" fill="#1a1a1a" />
        </svg>
      );
    case 'facebook':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14.5 20.5V13.2H17L17.4 10.2H14.5V8.3C14.5 7.4 14.8 6.8 16 6.8H17.5V4.1C17.2 4.1 16.3 4 15.2 4C12.9 4 11.4 5.4 11.4 8V10.2H8.8V13.2H11.4V20.5H14.5Z"
            stroke="#1a1a1a"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tiktok':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14.5 4V14.2C14.5 16.3 12.8 18 10.7 18C8.6 18 6.9 16.3 6.9 14.2C6.9 12.1 8.6 10.4 10.7 10.4C11.1 10.4 11.5 10.5 11.8 10.6"
            stroke="#1a1a1a"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M14.5 4C15.1 6.4 16.9 8.1 19.3 8.5"
            stroke="#1a1a1a"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

export function SocialContactGrid({
  channels,
  copiedChannelId,
  onCopy,
}: SocialContactGridProps) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {channels.map((channel, index) => (
        <motion.div
          key={channel.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.4,
            delay: index * 0.05,
            ease: EASE_EDITORIAL,
          }}
          whileHover={{ y: -4 }}
          className="flex flex-col justify-between rounded-[12px] bg-[#f2f2f2] p-6 transition-colors duration-200 hover:bg-[#e6e6e6]/80"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#ffffff]">
              <ChannelIcon id={channel.id} />
            </div>
            <span className="text-[12px] leading-[1.2] text-[#666666]">
              {channel.label}
            </span>
          </div>

          <div className="mt-6">
            <a
              href={channel.href}
              target={channel.external ? '_blank' : undefined}
              rel={channel.external ? 'noopener noreferrer' : undefined}
              className="block truncate text-[18px] leading-[1.25] text-[#1a1a1a] underline-offset-4 hover:underline tabular-nums"
              title={channel.value}
            >
              {channel.value}
            </a>
          </div>

          <div className="mt-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onCopy(channel.id, channel.copyValue)}
              className="flex-1 cursor-pointer whitespace-nowrap rounded-[8px] border border-[#e6e6e6] bg-[#ffffff] px-3 py-2.5 text-center text-[16px] leading-[1.25] text-[#1a1a1a] transition-colors duration-150 hover:border-[#1a1a1a]"
            >
              {copiedChannelId === channel.id ? 'Copiado' : 'Copiar'}
            </button>
            <a
              href={channel.href}
              target={channel.external ? '_blank' : undefined}
              rel={channel.external ? 'noopener noreferrer' : undefined}
              className="flex-1 whitespace-nowrap rounded-[8px] bg-[#262626] px-3 py-2.5 text-center text-[16px] leading-[1.25] text-[#ffffff] transition-opacity duration-150 hover:opacity-85"
            >
              Abrir
            </a>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
