import GradientWaves from './GradientWaves';

// Grays only, matching the editorial palette. Light mode uses ink on paper; dark mode inverts it.
const COLORS = {
  light: { horizonColor: '#1a1a1a', waveColor: '#999999', crestColor: '#ffffff', lightMode: true },
  dark: { horizonColor: '#f2f2f2', waveColor: '#666666', crestColor: '#ffffff', lightMode: false },
} as const;

/** Footer background: gradient waves that follow the page theme. Other props keep GradientWaves defaults. */
export function FooterFibers({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <GradientWaves
        {...COLORS[theme]}
        style={undefined}
        mouseInteraction
        swellOnClick
        intro
        parallaxStrength={0.5}
        mouseStrength={0.6}
        paused={false}
      />
    </div>
  );
}
