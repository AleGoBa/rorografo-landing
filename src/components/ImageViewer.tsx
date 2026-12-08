import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { XIcon } from 'lucide-animated';
import DepthCarousel, { type DepthCarouselItem } from './DepthCarousel';
import { AnimatedIcon } from './AnimatedIcon';

interface ImageViewerProps {
  items: DepthCarouselItem[];
  initialIndex: number;
  onClose: () => void;
}

// Project photos are 1200×896. Cards keep that ratio so the whole photo fits without cropping.
const PHOTO_RATIO = 1200 / 896;
const MAX_CARD_HEIGHT = 630;

function fitCardSize() {
  const cardHeight = Math.round(Math.min(MAX_CARD_HEIGHT, Math.max(240, window.innerHeight * 0.7)));
  return { cardWidth: Math.round(cardHeight * PHOTO_RATIO), cardHeight };
}

/** Full-screen version of the project carousel: same component, larger cards. Portaled to <body>. */
export function ImageViewer({ items, initialIndex, onClose }: ImageViewerProps) {
  const [size] = useState(fitCardSize);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return createPortal(
    <div
      data-image-viewer
      role="dialog"
      aria-modal="true"
      aria-label="Galería ampliada"
      onClick={(event) => {
        // React events bubble through portals, so keep this click from reaching a parent overlay.
        event.stopPropagation();
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 md:p-8"
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        aria-label="Cerrar galería"
        className="absolute right-4 top-4 z-[4000] inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[8px] border border-white/30 bg-paper text-ink transition-colors duration-150 hover:bg-mist"
      >
        <AnimatedIcon icon={XIcon} size={16} />
      </button>
      <div className="relative h-[85vh] w-full max-w-[1200px]">
        <DepthCarousel
          items={items}
          initialIndex={initialIndex}
          radius={12}
          cardWidth={size.cardWidth}
          cardHeight={size.cardHeight}
          className="depth-carousel--contain"
        />
      </div>
    </div>,
    document.body
  );
}
