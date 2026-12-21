import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useLocation } from 'react-router-dom';
import * as THREE from 'three';
import { useOptionalPreferences } from '../../context/PreferencesContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';
import { AboutScene } from './AboutScene';
import { ComponentsScene } from './ComponentsScene';
import { ExploreScene } from './ExploreScene';
import { HomeScene } from './HomeScene';
import { LearnScene } from './LearnScene';
import { PlaygroundScene } from './PlaygroundScene';
import { ThreeDLabScene } from './ThreeDLabScene';

type SceneKey =
  | 'home'
  | 'explore'
  | '3d-lab'
  | 'playground'
  | 'components'
  | 'learn'
  | 'about';

function resolveSceneKey(pathname: string): SceneKey {
  if (pathname.startsWith('/explore')) return 'explore';
  if (pathname.startsWith('/3d-lab')) return '3d-lab';
  if (pathname.startsWith('/playground')) return 'playground';
  if (pathname.startsWith('/components')) return 'components';
  if (pathname.startsWith('/learn')) return 'learn';
  if (pathname.startsWith('/about')) return 'about';
  return 'home';
}

/**
 * Balanced medium-brightness atmosphere target for each page (~60% dark space,
 * ~30% violet/blue illumination, ~10% highlights).
 */
const SCENE_OPACITY: Record<SceneKey, string> = {
  home: 'opacity-95',
  explore: 'opacity-82',
  '3d-lab': 'opacity-72',
  playground: 'opacity-78',
  components: 'opacity-78',
  learn: 'opacity-65',
  about: 'opacity-86',
};

function StudioReflectionMap() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 256, 128);
    grad.addColorStop(0, '#070818');
    grad.addColorStop(0.5, '#19143d');
    grad.addColorStop(1, '#060714');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);

    const glow = (x: number, y: number, r: number, inner: string, outer: string) => {
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, inner);
      g.addColorStop(1, outer);
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };

    glow(64, 34, 62, 'rgba(139, 92, 246, 0.85)', 'rgba(139, 92, 246, 0)');
    glow(192, 42, 60, 'rgba(56, 189, 248, 0.78)', 'rgba(56, 189, 248, 0)');
    glow(128, 96, 52, 'rgba(196, 181, 253, 0.55)', 'rgba(196, 181, 253, 0)');

    const tex = new THREE.CanvasTexture(canvas);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(gl);
    const target = pmrem.fromEquirectangular(tex);
    scene.environment = target.texture;

    return () => {
      scene.environment = null;
      tex.dispose();
      target.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function ParallaxCameraRig({
  sceneKey,
  scrollProgressRef,
  reduced,
  isCompact,
  children,
}: {
  sceneKey: SceneKey;
  scrollProgressRef?: MutableRefObject<number>;
  reduced: boolean;
  isCompact: boolean;
  children: ReactNode;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const { camera } = useThree();

  useEffect(() => {
    if (reduced || isCompact) return;
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced, isCompact]);

  useFrame(({ clock }, delta) => {
    const step = Math.min(delta * 2.8, 1);
    const scroll = reduced || sceneKey !== 'home' ? 0 : (scrollProgressRef?.current ?? 0);
    const t = reduced ? 0 : clock.getElapsedTime();

    const isHome = sceneKey === 'home';
    const targetCamX =
      pointerRef.current.x * (isHome ? 0.65 : 0.45) +
      Math.sin(t * (isHome ? 0.32 : 0.14)) * (isHome ? 0.42 : 0.18);
    const targetCamY =
      -pointerRef.current.y * (isHome ? 0.36 : 0.25) +
      scroll * 0.85 +
      Math.cos(t * (isHome ? 0.26 : 0.12)) * (isHome ? 0.22 : 0.1);
    const targetCamZ =
      7.4 +
      scroll * 1.4 +
      (isHome ? Math.sin(t * 0.22) * 0.38 : 0);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, step);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, step);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, step);
    camera.lookAt(0, 0, -2.5);

    if (rigRef.current && !reduced) {
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        pointerRef.current.x * (isHome ? 0.085 : 0.045) + scroll * 0.16,
        step
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        isHome ? pointerRef.current.y * 0.045 : 0,
        step
      );
    }
  });

  return <group ref={rigRef}>{children}</group>;
}

class BgErrorBoundary extends Component<
  { fallback: ReactNode; onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Crisp futuristic architectural SVG fallback shown instantaneously before WebGL
 * initializes and whenever WebGL is unavailable or context is lost.
 */
function StaticGeometricFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="crystal-grid-mist absolute inset-0 opacity-55" />
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-55"
        fill="none"
      >
        <defs>
          <linearGradient id="bgFrameViolet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="bgFrameBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <rect
          x="760"
          y="90"
          width="290"
          height="290"
          rx="42"
          stroke="url(#bgFrameViolet)"
          strokeWidth="18"
          transform="rotate(-8 905 235)"
        />
        <rect
          x="130"
          y="330"
          width="250"
          height="270"
          rx="36"
          stroke="url(#bgFrameBlue)"
          strokeWidth="14"
          transform="rotate(9 255 465)"
        />
        <rect
          x="920"
          y="420"
          width="160"
          height="160"
          rx="28"
          stroke="url(#bgFrameBlue)"
          strokeWidth="10"
        />
      </svg>
    </div>
  );
}

export function BackgroundManager({
  scrollProgressRef,
}: {
  scrollProgressRef?: MutableRefObject<number>;
}) {
  const { pathname } = useLocation();
  const sceneKey = useMemo(() => resolveSceneKey(pathname), [pathname]);
  const reduced = useReducedMotion();
  const prefs = useOptionalPreferences();
  const glowEnabled = prefs?.ambientGlow ?? true;

  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  const [tabHidden, setTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth <= 768);
    const onVisibility = () => setTabHidden(document.hidden);
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const activeScene = useMemo(() => {
    const props = { reduced, isCompact };
    switch (sceneKey) {
      case 'explore':
        return <ExploreScene {...props} />;
      case '3d-lab':
        return <ThreeDLabScene {...props} />;
      case 'playground':
        return <PlaygroundScene {...props} />;
      case 'components':
        return <ComponentsScene {...props} />;
      case 'learn':
        return <LearnScene {...props} />;
      case 'about':
        return <AboutScene {...props} />;
      case 'home':
      default:
        return <HomeScene {...props} />;
    }
  }, [sceneKey, reduced, isCompact]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05050a] transition-opacity duration-700',
        glowEnabled ? SCENE_OPACITY[sceneKey] : 'opacity-45'
      )}
    >
      {/* Balanced dark cosmic nebula wash (~60% dark space, ~30% violet/blue glow) */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(56% 52% at 68% 36%, rgba(124, 58, 237, 0.22) 0%, transparent 70%)',
            'radial-gradient(46% 42% at 22% 74%, rgba(59, 130, 246, 0.16) 0%, transparent 68%)',
            'radial-gradient(44% 38% at 84% 78%, rgba(56, 189, 248, 0.12) 0%, transparent 66%)',
            'linear-gradient(145deg, #04040a 0%, #070818 52%, #05050c 100%)',
          ].join(','),
        }}
      />

      {/* Instant paint / WebGL fallback */}
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-700',
          webglReady && !webglFailed ? 'opacity-0' : 'opacity-100'
        )}
      >
        <StaticGeometricFallback />
      </div>

      {/* Real-time shared Three.js / R3F 3D Background Canvas */}
      {!webglFailed && (
        <div
          className={cn(
            'absolute inset-0 transition-opacity duration-700',
            webglReady ? 'opacity-100' : 'opacity-0'
          )}
        >
          <BgErrorBoundary
            fallback={null}
            onError={() => {
              setWebglReady(false);
              setWebglFailed(true);
            }}
          >
            <Canvas
              dpr={[1, isCompact ? 1.25 : 1.5]}
              camera={{ position: [0, 0, 7.4], fov: 44, near: 0.1, far: 45 }}
              frameloop={tabHidden ? 'never' : reduced ? 'demand' : 'always'}
              gl={{
                antialias: !isCompact,
                alpha: true,
                powerPreference: 'high-performance',
              }}
              onCreated={({ gl }) => {
                const canvas = gl.domElement;
                canvas.addEventListener(
                  'webglcontextlost',
                  (e) => {
                    e.preventDefault();
                    setWebglReady(false);
                    setWebglFailed(true);
                  },
                  false
                );
                setWebglReady(true);
              }}
              className="h-full w-full"
            >
              <StudioReflectionMap />
              <fogExp2 attach="fog" args={['#05050c', 0.062]} />

              {/* Controlled medium-brightness lighting */}
              <ambientLight intensity={0.28} color="#312e81" />
              <directionalLight position={[-5, 5, 5]} intensity={1.8} color="#818cf8" />
              <directionalLight position={[6, 3, 4]} intensity={1.6} color="#7dd3fc" />
              <pointLight position={[2.8, 1.2, -1]} intensity={10} distance={14} color="#a855f7" />
              <pointLight position={[-4.0, -1.6, -1]} intensity={8} distance={12} color="#38bdf8" />

              <ParallaxCameraRig
                sceneKey={sceneKey}
                scrollProgressRef={scrollProgressRef}
                reduced={reduced}
                isCompact={isCompact}
              >
                {activeScene}
              </ParallaxCameraRig>
            </Canvas>
          </BgErrorBoundary>
        </div>
      )}

      {/* Controlled readability scrim so headings and cards remain sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 84% 78% at 52% 48%, rgba(5, 5, 10, 0.14) 30%, rgba(5, 5, 10, 0.62) 100%)',
        }}
      />
    </div>
  );
}
