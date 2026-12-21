import { lazy, Suspense, useCallback, useEffect, useRef, useState, type CSSProperties, type MutableRefObject } from 'react';
import { useOptionalPreferences } from '../../context/PreferencesContext';
import { cn } from '../../utils/cn';

const CrystalScene3D = lazy(() =>
  import('./CrystalScene3D').then((mod) => ({ default: mod.CrystalScene3D }))
);

type CrystalVariant = 'hero' | 'amethyst' | 'splinter' | 'prism' | 'diamond';

interface CrystalSpec {
  id: string;
  variant: CrystalVariant;
  className: string;
  animationClass: string;
  delay: string;
  depth: number;
  opacity: number;
  blur?: string;
}

interface ParticleSpec {
  id: string;
  left: string;
  top: string;
  size: number;
  color: string;
  dx: string;
  dy: string;
  duration: string;
  delay: string;
  opacity: number;
  desktopOnly?: boolean;
}

/**
 * Clearly visible floating faceted crystals inspired by the UIverse reference image:
 * one dominant central-right translucent hero crystal surrounded by smaller
 * floating crystals at varied sizes, angles, depths, and animation speeds.
 */
const CRYSTALS: CrystalSpec[] = [
  // 1. Large central-right hero translucent iridescent crystal
  {
    id: 'hero-crystal',
    variant: 'hero',
    className:
      'left-1/2 top-1/2 w-68 -translate-x-1/2 -translate-y-1/2 sm:w-88 lg:left-[63%] lg:top-1/2 lg:w-116',
    animationClass: 'anim-crystal-hero',
    delay: '0s',
    depth: 26,
    opacity: 0.96,
  },
  // 2. Smaller upper-center/left faceted amethyst crystal
  {
    id: 'amethyst-upper',
    variant: 'amethyst',
    className:
      'left-[6%] top-[14%] w-24 sm:left-[12%] sm:top-[16%] sm:w-32 lg:left-[44%] lg:top-[11%] lg:w-44',
    animationClass: 'anim-crystal-a',
    delay: '-2.5s',
    depth: -18,
    opacity: 0.92,
  },
  // 3. Tall razor-sharp translucent glass splinter (upper-right)
  {
    id: 'splinter-right',
    variant: 'splinter',
    className:
      'right-[4%] top-[12%] w-20 sm:right-[10%] sm:top-[12%] sm:w-28 lg:right-[17%] lg:top-[8%] lg:w-36',
    animationClass: 'anim-crystal-b',
    delay: '-4s',
    depth: 22,
    opacity: 0.9,
  },
  // 4. Mid-right glowing prism crystal
  {
    id: 'prism-right',
    variant: 'prism',
    className:
      'bottom-[10%] right-[4%] w-24 sm:bottom-[14%] sm:right-[8%] sm:w-36 lg:bottom-[18%] lg:right-[6%] lg:w-48',
    animationClass: 'anim-crystal-c',
    delay: '-6s',
    depth: -24,
    opacity: 0.9,
  },
  // 5. Smaller glowing electric-blue diamond (lower-left)
  {
    id: 'diamond-left',
    variant: 'diamond',
    className:
      'bottom-[12%] left-[5%] w-16 sm:bottom-[14%] sm:left-[12%] sm:w-24 lg:bottom-[16%] lg:left-[38%] lg:w-28',
    animationClass: 'anim-crystal-spin',
    delay: '-1.5s',
    depth: 16,
    opacity: 0.85,
  },
  // 6. Distant soft-focus background crystal for depth (desktop/tablet)
  {
    id: 'distant-gem',
    variant: 'diamond',
    className: 'right-[28%] top-[44%] hidden w-14 opacity-75 sm:block lg:right-[11%] lg:top-[38%] lg:w-16',
    animationClass: 'anim-crystal-a',
    delay: '-8s',
    depth: 10,
    opacity: 0.65,
    blur: 'blur-[1.5px]',
  },
];

const PARTICLES: ParticleSpec[] = [
  { id: 'p1', left: '14%', top: '28%', size: 3.5, color: '#ffb892', dx: '26px', dy: '-54px', duration: '10s', delay: '0s', opacity: 0.9 },
  { id: 'p2', left: '24%', top: '72%', size: 3, color: '#7dd3fc', dx: '-20px', dy: '-44px', duration: '12s', delay: '-2s', opacity: 0.85 },
  { id: 'p3', left: '38%', top: '20%', size: 2.5, color: '#f5f3ff', dx: '30px', dy: '38px', duration: '14s', delay: '-4s', opacity: 0.8 },
  { id: 'p4', left: '52%', top: '80%', size: 4, color: '#f6b392', dx: '-22px', dy: '-56px', duration: '9.5s', delay: '-1s', opacity: 0.95 },
  { id: 'p5', left: '64%', top: '24%', size: 3, color: '#a78bfa', dx: '-28px', dy: '42px', duration: '13s', delay: '-3s', opacity: 0.9 },
  { id: 'p6', left: '76%', top: '62%', size: 4.5, color: '#ffb892', dx: '24px', dy: '-48px', duration: '11s', delay: '-5s', opacity: 0.88 },
  { id: 'p7', left: '88%', top: '34%', size: 3, color: '#e0f2fe', dx: '-30px', dy: '-36px', duration: '12.5s', delay: '-6s', opacity: 0.85 },
  { id: 'p8', left: '48%', top: '42%', size: 2.5, color: '#c4b5fd', dx: '20px', dy: '-34px', duration: '8.5s', delay: '-2.5s', opacity: 0.9 },
  { id: 'p9', left: '8%', top: '54%', size: 2.5, color: '#60a5fa', dx: '32px', dy: '-30px', duration: '13.5s', delay: '-7s', opacity: 0.72, desktopOnly: true },
  { id: 'p10', left: '44%', top: '66%', size: 3.5, color: '#f79bd3', dx: '-24px', dy: '-48px', duration: '10.5s', delay: '-3.5s', opacity: 0.82, desktopOnly: true },
  { id: 'p11', left: '58%', top: '14%', size: 2, color: '#fff4ea', dx: '22px', dy: '34px', duration: '15s', delay: '-8s', opacity: 0.85, desktopOnly: true },
  { id: 'p12', left: '70%', top: '76%', size: 3.5, color: '#ffb892', dx: '18px', dy: '-52px', duration: '9.8s', delay: '-4.5s', opacity: 0.9, desktopOnly: true },
  { id: 'p13', left: '82%', top: '48%', size: 2.5, color: '#7dd3fc', dx: '-26px', dy: '-38px', duration: '11.5s', delay: '-1.5s', opacity: 0.78, desktopOnly: true },
  { id: 'p14', left: '92%', top: '72%', size: 3, color: '#c084fc', dx: '-20px', dy: '-44px', duration: '12.2s', delay: '-5.5s', opacity: 0.82, desktopOnly: true },
  { id: 'p15', left: '34%', top: '86%', size: 2.5, color: '#e0e7ff', dx: '26px', dy: '-42px', duration: '14.2s', delay: '-6.5s', opacity: 0.76, desktopOnly: true },
  { id: 'p16', left: '60%', top: '52%', size: 3, color: '#38bdf8', dx: '-18px', dy: '-46px', duration: '10.2s', delay: '-7.5s', opacity: 0.88, desktopOnly: true },
  { id: 'p17', left: '74%', top: '16%', size: 2.5, color: '#f6b392', dx: '-24px', dy: '28px', duration: '13.2s', delay: '-9s', opacity: 0.8, desktopOnly: true },
  { id: 'p18', left: '84%', top: '26%', size: 2, color: '#f8fafc', dx: '16px', dy: '-32px', duration: '11.8s', delay: '-0.5s', opacity: 0.9, desktopOnly: true },
];

function CrystalSvg({ variant }: { variant: CrystalVariant }) {
  if (variant === 'hero') {
    return (
      <svg
        viewBox="0 0 360 460"
        fill="none"
        className="h-auto w-full"
        style={{
          filter:
            'drop-shadow(0 0 36px rgba(139, 92, 246, 0.52)) drop-shadow(0 0 70px rgba(56, 189, 248, 0.28))',
        }}
      >
        <defs>
          <linearGradient id="heroFacetCobalt" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#4f46e5" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id="heroFacetViolet" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#d8b4fe" stopOpacity="0.8" />
            <stop offset="45%" stopColor="#7e22ce" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#31105c" stopOpacity="0.84" />
          </linearGradient>
          <linearGradient id="heroFacetPeach" x1="0%" y1="15%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#ffdec9" stopOpacity="0.78" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="heroFacetDeep" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.68" />
            <stop offset="55%" stopColor="#3b0764" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="heroEdgeWarm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff7ed" stopOpacity="0.98" />
            <stop offset="50%" stopColor="#f6b392" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Outer halo core glow */}
        <ellipse cx="184" cy="230" rx="110" ry="165" fill="rgba(139,92,246,0.16)" />

        {/* Upper-left luminous cobalt facet */}
        <polygon
          points="242,22 44,234 176,266"
          fill="url(#heroFacetCobalt)"
          stroke="rgba(224,242,254,0.85)"
          strokeWidth="1.4"
        />
        {/* Upper-right warm rose-gold / iridescent facet */}
        <polygon
          points="242,22 318,228 176,266"
          fill="url(#heroFacetPeach)"
          stroke="url(#heroEdgeWarm)"
          strokeWidth="1.6"
        />
        {/* Lower-left vibrant amethyst / violet facet */}
        <polygon
          points="44,234 166,436 176,266"
          fill="url(#heroFacetViolet)"
          stroke="rgba(233,213,255,0.82)"
          strokeWidth="1.3"
        />
        {/* Lower-right deep refractive indigo facet */}
        <polygon
          points="318,228 166,436 176,266"
          fill="url(#heroFacetDeep)"
          stroke="url(#heroEdgeWarm)"
          strokeWidth="1.4"
        />
        {/* Internal crisp prism bevel highlight */}
        <polygon
          points="242,22 142,244 176,266"
          fill="rgba(255,255,255,0.22)"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="0.9"
        />
        {/* Razor-sharp warm copper inner crease */}
        <polyline
          points="44,234 176,266 318,228"
          fill="none"
          stroke="url(#heroEdgeWarm)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Vertical specular spine */}
        <line
          x1="242"
          y1="22"
          x2="166"
          y2="436"
          stroke="rgba(255,248,242,0.72)"
          strokeWidth="1.2"
        />
        {/* Starburst glint on apex */}
        <circle cx="242" cy="22" r="4" fill="#fff7ed" opacity="0.95" />
        <circle cx="176" cy="266" r="3" fill="#ffdec9" opacity="0.85" />
      </svg>
    );
  }

  if (variant === 'amethyst') {
    return (
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="h-auto w-full"
        style={{
          filter: 'drop-shadow(0 0 28px rgba(124, 58, 237, 0.45))',
        }}
      >
        <defs>
          <linearGradient id="ameTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.72" />
            <stop offset="60%" stopColor="#4338ca" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="ameWarm" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#fed7aa" stopOpacity="0.58" />
            <stop offset="55%" stopColor="#6d28d9" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#17122b" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <polygon points="108,16 32,76 92,126 174,62" fill="url(#ameTop)" stroke="rgba(224,242,254,0.72)" strokeWidth="1.2" />
        <polygon points="174,62 92,126 122,202 194,132" fill="url(#ameWarm)" stroke="rgba(253,210,176,0.7)" strokeWidth="1.2" />
        <polygon points="32,76 26,154 122,202 92,126" fill="rgba(46,16,101,0.82)" stroke="rgba(196,181,253,0.6)" strokeWidth="1.1" />
        <polygon points="108,16 92,126 144,82" fill="rgba(255,255,255,0.18)" />
        <line x1="108" y1="16" x2="122" y2="202" stroke="rgba(255,244,230,0.48)" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'splinter') {
    return (
      <svg
        viewBox="0 0 180 300"
        fill="none"
        className="h-auto w-full"
        style={{
          filter: 'drop-shadow(0 0 26px rgba(168, 85, 247, 0.45)) drop-shadow(0 0 40px rgba(246, 179, 146, 0.22))',
        }}
      >
        <defs>
          <linearGradient id="splinterA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff7ed" stopOpacity="0.82" />
            <stop offset="45%" stopColor="#c4b5fd" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.48" />
          </linearGradient>
          <linearGradient id="splinterB" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f6b392" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#6366f1" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.72" />
          </linearGradient>
        </defs>
        <polygon points="56,12 138,148 92,282 78,162" fill="url(#splinterA)" stroke="rgba(255,237,213,0.82)" strokeWidth="1.2" />
        <polygon points="56,12 78,162 92,282 32,140" fill="url(#splinterB)" stroke="rgba(216,180,254,0.72)" strokeWidth="1.1" />
        <line x1="56" y1="12" x2="92" y2="282" stroke="rgba(255,255,255,0.68)" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 'prism') {
    return (
      <svg
        viewBox="0 0 240 200"
        fill="none"
        className="h-auto w-full"
        style={{
          filter: 'drop-shadow(0 0 28px rgba(56, 189, 248, 0.36)) drop-shadow(0 0 42px rgba(246, 179, 146, 0.25))',
        }}
      >
        <defs>
          <linearGradient id="prismTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.76" />
            <stop offset="55%" stopColor="#818cf8" stopOpacity="0.64" />
            <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.78" />
          </linearGradient>
          <linearGradient id="prismRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd4b8" stopOpacity="0.76" />
            <stop offset="55%" stopColor="#a855f7" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.82" />
          </linearGradient>
        </defs>
        <polygon points="120,16 26,86 122,118 214,72" fill="url(#prismTop)" stroke="rgba(224,242,254,0.8)" strokeWidth="1.2" />
        <polygon points="26,86 42,158 122,186 122,118" fill="rgba(59,7,100,0.82)" stroke="rgba(196,181,253,0.68)" strokeWidth="1.1" />
        <polygon points="214,72 122,118 122,186 198,140" fill="url(#prismRight)" stroke="rgba(255,212,184,0.82)" strokeWidth="1.2" />
        <polygon points="120,16 82,92 122,118" fill="rgba(255,255,255,0.22)" />
        <line x1="26" y1="86" x2="214" y2="72" stroke="rgba(255,255,255,0.52)" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className="h-auto w-full"
      style={{
        filter: 'drop-shadow(0 0 22px rgba(96, 165, 250, 0.55))',
      }}
    >
      <defs>
        <linearGradient id="diaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.86" />
          <stop offset="48%" stopColor="#8b5cf6" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.72" />
        </linearGradient>
      </defs>
      <polygon points="90,10 166,90 90,170 14,90" fill="url(#diaGrad)" stroke="rgba(224,242,254,0.85)" strokeWidth="1.3" />
      <polygon points="90,10 128,90 90,170 52,90" fill="rgba(255,255,255,0.2)" stroke="rgba(255,237,213,0.65)" strokeWidth="0.9" />
      <line x1="14" y1="90" x2="166" y2="90" stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
      <line x1="90" y1="10" x2="90" y2="170" stroke="rgba(255,244,230,0.62)" strokeWidth="1" />
    </svg>
  );
}

interface CrystalBackdropProps {
  /** Use full cinematic intensity on the homepage, quieter on sub-routes. */
  subdued?: boolean;
  /** Optional scroll progress ref (0 → 1) fed from GSAP ScrollTrigger on HomePage. */
  scrollProgressRef?: MutableRefObject<number>;
}

/**
 * Guaranteed-visible floating iridescent crystal backdrop combining:
 * 1) Layered inline SVG geometric crystals + drifting particles (instant first paint
 *    and automatic fallback if WebGL is unavailable).
 * 2) Enhanced React Three Fiber 3D crystal & stardust scene (lazily mounted on the
 *    homepage and cross-faded in once WebGL is ready, avoiding duplicate visuals).
 */
export function CrystalBackdrop({ subdued = false, scrollProgressRef }: CrystalBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefs = useOptionalPreferences();
  const glowEnabled = prefs?.ambientGlow ?? true;
  const [webglReady, setWebglReady] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const handleReady = useCallback(() => setWebglReady(true), []);
  const handleUnavailable = useCallback(() => {
    setWebglReady(false);
    setWebglUnavailable(true);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    if (reducedMotion.matches || coarsePointer.matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const update = () => {
      el.style.setProperty('--parallax-x', targetX.toFixed(3));
      el.style.setProperty('--parallax-y', targetY.toFixed(3));
      rafId = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030308] transition-opacity duration-500',
        subdued ? (glowEnabled ? 'opacity-45' : 'opacity-20') : glowEnabled ? 'opacity-100' : 'opacity-55'
      )}
    >
      {/* Diagonal cosmic nebula wash (pitch-black left → violet/indigo right) */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(54% 62% at 64% 46%, rgba(109, 40, 217, 0.34) 0%, rgba(46, 16, 101, 0.18) 46%, transparent 76%)',
            'radial-gradient(40% 38% at 78% 12%, rgba(168, 120, 255, 0.28) 0%, transparent 66%)',
            'radial-gradient(42% 40% at 72% 84%, rgba(244, 152, 114, 0.18) 0%, transparent 68%)',
            'linear-gradient(115deg, #020206 0%, #030309 32%, #0a0720 70%, #05040d 100%)',
          ].join(','),
        }}
      />

      {/* Soft animated upper-right spotlight beam */}
      <div
        className="anim-aurora absolute right-[4%] top-[-12%] h-136 w-120 rotate-18 rounded-full sm:h-192 sm:w-2xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(196, 175, 255, 0.24) 0%, rgba(124, 58, 237, 0.14) 38%, transparent 72%)',
          filter: 'blur(68px)',
        }}
      />

      {/* Subtle warm rose-amber glow behind lower crystal cluster */}
      <div
        className="anim-aurora absolute bottom-[-10%] right-[14%] h-88 w-104 rounded-full sm:h-120 sm:w-152"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 158, 114, 0.2) 0%, rgba(147, 51, 234, 0.14) 45%, transparent 74%)',
          filter: 'blur(64px)',
          animationDelay: '-6s',
        }}
      />

      {/* Subtle atmospheric ring framing the hero crystal */}
      <div
        className="anim-halo absolute left-1/2 top-1/2 h-88 w-88 rounded-full border border-accent-violet/20 sm:h-120 sm:w-120 lg:left-[63%]"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.16) 0%, rgba(56, 189, 248, 0.08) 44%, transparent 74%)',
        }}
      />

      {/* Enhanced live React Three Fiber 3D crystal scene (homepage only, fades in when ready) */}
      {!subdued && !webglUnavailable && (
        <div
          className={cn(
            'absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none',
            webglReady ? 'opacity-100' : 'opacity-0'
          )}
        >
          <Suspense fallback={null}>
            <CrystalScene3D
              scrollProgressRef={scrollProgressRef}
              onReady={handleReady}
              onUnavailable={handleUnavailable}
            />
          </Suspense>
        </div>
      )}

      {/* Clearly visible floating translucent SVG crystals (instant paint & WebGL fallback) */}
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-700',
          webglReady && !subdued ? 'opacity-0' : 'opacity-100'
        )}
      >
        {CRYSTALS.map((crystal) => (
          <div
            key={crystal.id}
            className={cn('parallax-layer absolute', crystal.className, crystal.blur)}
            style={{ '--depth': `${crystal.depth}px` } as CSSProperties}
          >
            <div
              className={crystal.animationClass}
              style={{ opacity: crystal.opacity, animationDelay: crystal.delay }}
            >
              <CrystalSvg variant={crystal.variant} />
            </div>
          </div>
        ))}
      </div>

      {/* Glowing drifting particles */}
      {PARTICLES.map((particle) => (
        <span
          key={particle.id}
          className={cn(
            'anim-particle absolute rounded-full',
            particle.desktopOnly && 'hidden sm:block'
          )}
          style={
            {
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              backgroundColor: particle.color,
              boxShadow: `0 0 ${particle.size * 4}px ${particle.color}, 0 0 ${particle.size * 2}px rgba(255,255,255,0.65)`,
              '--dx': particle.dx,
              '--dy': particle.dy,
              '--duration': particle.duration,
              '--delay': particle.delay,
            } as CSSProperties
          }
        />
      ))}

      {/* Blurred foreground basalt shard — bottom-left lens depth */}
      <svg
        viewBox="0 0 360 220"
        fill="none"
        className="anim-crystal-b absolute -bottom-10 -left-10 hidden w-64 opacity-70 sm:block md:w-80 lg:w-96"
        style={{ filter: 'blur(7px)' }}
      >
        <polygon points="0,220 0,88 94,42 208,118 286,220" fill="#17122b" />
        <polygon points="94,42 208,118 142,158 34,124" fill="rgba(167, 139, 250, 0.28)" />
        <polygon points="208,118 286,220 142,158" fill="rgba(244, 158, 114, 0.22)" />
      </svg>

      {/* Blurred foreground dark crystal fragment — bottom-right lens depth */}
      <svg
        viewBox="0 0 340 240"
        fill="none"
        className="anim-crystal-a absolute -bottom-12 -right-8 hidden w-56 opacity-65 sm:block md:w-72 lg:w-104"
        style={{ filter: 'blur(8px)', animationDelay: '-4s' }}
      >
        <polygon points="340,240 60,240 162,78 278,34 340,126" fill="#1c1533" />
        <polygon points="162,78 278,34 218,162 96,210" fill="rgba(216, 180, 254, 0.34)" />
        <polygon points="278,34 340,126 218,162" fill="rgba(251, 182, 146, 0.26)" />
      </svg>

      {/* Left-side soft readability scrim so editorial typography stays razor-sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(2, 2, 7, 0.62) 0%, rgba(2, 2, 7, 0.22) 36%, transparent 62%)',
        }}
      />

      {/* Cinematic edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 84% 78% at 54% 48%, transparent 50%, rgba(2, 2, 7, 0.62) 100%)',
        }}
      />
    </div>
  );
}
