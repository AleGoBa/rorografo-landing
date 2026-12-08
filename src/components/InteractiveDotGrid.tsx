import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const DEFAULT_SPACING = 20;
const DEFAULT_RADIUS = 130;
const DEFAULT_DOT_SIZE = 1;
const DEFAULT_DOT_GROW = 1.2;
const BASE_A = 0.13;
const PEAK_A = 0.92;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
// A dot this close to its target snaps onto it, so settled dots stop counting as moving.
const SNAP = 0.002;

export interface DotGridColors {
  background?: string;
  // dot and highlight take "r,g,b" strings, not hex: they are split into numbers.
  dot?: string;
  highlight?: string;
  baseAlpha?: number;
  peakAlpha?: number;
}

interface InteractiveDotGridProps {
  showLabel?: boolean;
  colors?: DotGridColors;
  className?: string;
  /** Distance between dots, in px. */
  spacing?: number;
  /** How far the cursor reaches, in px. */
  radius?: number;
  /** Resting dot size, in px. */
  dotSize?: number;
  /** Extra size a dot gains under the cursor, in px. */
  dotGrow?: number;
}

export default function InteractiveDotGrid({
  showLabel = true,
  colors,
  className,
  spacing = DEFAULT_SPACING,
  radius = DEFAULT_RADIUS,
  dotSize = DEFAULT_DOT_SIZE,
  dotGrow = DEFAULT_DOT_GROW,
}: InteractiveDotGridProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);
  const colorsRef = useRef(colors);
  colorsRef.current = colors;
  // Primitive copies, so the paint effect re-runs (and repaints) when the theme's colors change.
  const dotRGB = colors?.dot;
  const highlightRGB = colors?.highlight;
  const baseAlpha = colors?.baseAlpha;
  const peakAlpha = colors?.peakAlpha;
  const isDarkRef = useRef(
    typeof window !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );
  const [isDark, setIsDark] = useState(true);

  useIsomorphicLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const check = () => {
      const card = el.closest('[data-card-theme]');
      const dark = card
        ? card.classList.contains('dark')
        : document.documentElement.classList.contains('dark');
      setIsDark(dark);
      isDarkRef.current = dark;
    };
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const cardWrapper = el.closest('[data-card-theme]');
    if (cardWrapper) observer.observe(cardWrapper, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Reduced motion: the dots are painted once at rest and the pointer is never tracked.
    const reduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;

    type Dot = { x: number; y: number; b: number };
    let dots: Dot[] = [];
    let animId = 0;
    let alive = true;
    let cw = 0;
    let ch = 0;

    function paint() {
      if (!ctx) return;
      ctx.clearRect(0, 0, cw, ch);

      const ov = colorsRef.current;
      const dark = isDarkRef.current;
      const restRGB = ov?.dot ?? (dark ? '255,255,255' : '28,25,22');
      const litRGB = ov?.highlight ?? restRGB;
      const baseA = ov?.baseAlpha ?? (dark ? BASE_A : 0.25);
      const peakA = ov?.peakAlpha ?? PEAK_A;
      const [r0, g0, b0] = restRGB.split(',').map(Number);
      const [r1, g1, b1] = litRGB.split(',').map(Number);

      for (const d of dots) {
        const alpha = baseA + (peakA - baseA) * d.b;
        const sz = dotSize + d.b * dotGrow;
        const r = Math.round(r0 + (r1 - r0) * d.b);
        const g = Math.round(g0 + (g1 - g0) * d.b);
        const b = Math.round(b0 + (b1 - b0) * d.b);
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(2)})`;
        ctx.fillRect(d.x - sz / 2, d.y - sz / 2, sz, sz);
      }
    }

    // Moves every dot one step toward its target. Returns false when no dot changed.
    function step(): boolean {
      const pointer = mouseRef.current;
      const mx = pointer?.x ?? -99999;
      const my = pointer?.y ?? -99999;
      const r2 = radius * radius;
      let moved = false;

      for (const d of dots) {
        const dx = d.x - mx;
        const dy = d.y - my;
        const dist2 = dx * dx + dy * dy;
        const tgt = dist2 < r2 ? Math.pow(1 - Math.sqrt(dist2) / radius, 1.5) : 0;

        let next =
          Math.abs(tgt - d.b) < SNAP ? tgt : d.b + (tgt > d.b ? 0.16 : 0.07) * (tgt - d.b);
        if (next < 0.004) next = 0;
        if (next !== d.b) {
          d.b = next;
          moved = true;
        }
      }
      return moved;
    }

    function frame() {
      animId = 0;
      if (!alive) return;
      if (step()) {
        paint();
        animId = requestAnimationFrame(frame);
      }
    }

    // The loop runs only while dots are moving; it idles at zero cost otherwise.
    function wake() {
      if (alive && !animId) animId = requestAnimationFrame(frame);
    }

    function build() {
      if (!canvas || !ctx) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      cw = rect.width;
      ch = rect.height;
      if (!cw || !ch) return;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.floor(cw / spacing) + 2;
      const rows = Math.floor(ch / spacing) + 2;
      const ox = (cw % spacing) / 2;
      const oy = (ch % spacing) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({ x: ox + c * spacing, y: oy + r * spacing, b: 0 });
        }
      }
      // Resizing clears the canvas, so the rest state is always repainted here.
      paint();
      wake();
    }

    const updateFromClient = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: clientX - rect.left, y: clientY - rect.top };
      wake();
    };
    const onMouseMove = (e: MouseEvent) => updateFromClient(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) updateFromClient(t.clientX, t.clientY);
    };
    const clearPointer = () => {
      mouseRef.current = null;
      wake();
    };

    if (!reduced) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('touchend', clearPointer, { passive: true });
      window.addEventListener('touchcancel', clearPointer, { passive: true });
      document.addEventListener('mouseleave', clearPointer);
    }

    build();

    const ro = new ResizeObserver(build);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    return () => {
      alive = false;
      cancelAnimationFrame(animId);
      ro.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', clearPointer);
      window.removeEventListener('touchcancel', clearPointer);
      document.removeEventListener('mouseleave', clearPointer);
    };
  }, [spacing, radius, dotSize, dotGrow, dotRGB, highlightRGB, baseAlpha, peakAlpha]);

  const bg = colors?.background ?? (isDark ? '#110F0C' : '#F5F1EA');
  const labelColor = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(28,25,22,0.45)';
  const hintColor = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(28,25,22,0.22)';

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden ${className ?? 'min-h-screen'}`}
      style={{ background: bg }}
    >
      <canvas ref={canvasRef} className="absolute inset-0" style={{ width: '100%', height: '100%' }} />
      {showLabel && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2">
          <span style={{ color: labelColor, fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Dot Grid
          </span>
          <span
            style={{
              color: hintColor,
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            hover to illuminate
          </span>
        </div>
      )}
    </div>
  );
}
