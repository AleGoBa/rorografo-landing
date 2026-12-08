import GradientWaves from './GradientWaves';

// Grays only, matching the editorial palette. Light mode uses ink on paper; dark mode inverts it.
const COLORS = {
  light: { horizonColor: '#1a1a1a', waveColor: '#999999', crestColor: '#ffffff', lightMode: true },
  dark: { horizonColor: '#f2f2f2', waveColor: '#666666', crestColor: '#ffffff', lightMode: false },
} as const;

/** Footer background: gradient waves that follow the page theme. */
export function FooterFibers({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <GradientWaves
        {...COLORS[theme]}
        style={undefined}
        speed={0.4}
        amplitude={2.5}
        relief={1}
        lightAngle={120}
        mouseInteraction
        swellOnClick
        waveScale={0.6}
        waveRatio={0.9}
        swell={35}
        turbulence={20}
        tilt={64}
        zoom={1}
        height={5.5}
        fogDepth={15}
        sheen={0}
        brightness={1}
        opacity={1}
        grain={0.2}
        quality="medium"
        intro
        parallaxStrength={0.5}
        mouseStrength={0.6}
        paused={false}
      />
    </div>
  );
}
