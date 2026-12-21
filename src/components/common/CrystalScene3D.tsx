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
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ShardConfig {
  id: string;
  geometryType: 'heroShard' | 'bipyramid' | 'splinter' | 'rightPrism' | 'rock' | 'miniGem';
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  emissive: string;
  emissiveIntensity: number;
  edgeColor: string;
  edgeOpacity: number;
  metalness: number;
  roughness: number;
  opacity: number;
  floatSpeed: number;
  floatAmp: number;
  rotSpeed: [number, number, number];
  phase: number;
}

const CRYSTAL_SHARDS: ShardConfig[] = [
  // Dominant hero iridescent bipyramid shard (center-right focal sculpture)
  {
    id: 'hero-crystal',
    geometryType: 'heroShard',
    position: [1.55, -0.35, 0.25],
    rotation: [0.16, -0.45, -0.34],
    scale: [1.28, 2.05, 1.12],
    color: '#3f5cf7',
    emissive: '#3b1578',
    emissiveIntensity: 0.42,
    edgeColor: '#f6b392',
    edgeOpacity: 0.72,
    metalness: 0.52,
    roughness: 0.14,
    opacity: 0.9,
    floatSpeed: 0.52,
    floatAmp: 0.18,
    rotSpeed: [0.05, 0.12, 0.03],
    phase: 0,
  },
  // Secondary chunky upper-left dark amethyst crystal behind hero
  {
    id: 'upper-octa',
    geometryType: 'bipyramid',
    position: [0.75, 1.65, -0.85],
    rotation: [0.42, 0.55, 0.24],
    scale: [1.05, 1.15, 0.95],
    color: '#2b2f72',
    emissive: '#4c1d95',
    emissiveIntensity: 0.3,
    edgeColor: '#b9a8ff',
    edgeOpacity: 0.55,
    metalness: 0.62,
    roughness: 0.22,
    opacity: 0.92,
    floatSpeed: 0.38,
    floatAmp: 0.15,
    rotSpeed: [-0.04, 0.09, 0.02],
    phase: 1.4,
  },
  // Tall razor-sharp translucent glass splinter (upper-right)
  {
    id: 'top-splinter',
    geometryType: 'splinter',
    position: [2.95, 1.85, -0.35],
    rotation: [0.18, -0.25, 0.12],
    scale: [0.48, 1.38, 0.44],
    color: '#9fb8ff',
    emissive: '#6d28d9',
    emissiveIntensity: 0.32,
    edgeColor: '#ffe0cc',
    edgeOpacity: 0.8,
    metalness: 0.38,
    roughness: 0.1,
    opacity: 0.72,
    floatSpeed: 0.62,
    floatAmp: 0.2,
    rotSpeed: [0.03, -0.1, 0.04],
    phase: 2.3,
  },
  // Mid-right floating warm-tinted prism shard
  {
    id: 'right-prism',
    geometryType: 'rightPrism',
    position: [4.25, -0.65, -0.5],
    rotation: [-0.28, -0.7, 0.45],
    scale: [0.85, 0.92, 0.75],
    color: '#5b4ca8',
    emissive: '#9a4468',
    emissiveIntensity: 0.28,
    edgeColor: '#ffd4b8',
    edgeOpacity: 0.7,
    metalness: 0.56,
    roughness: 0.18,
    opacity: 0.88,
    floatSpeed: 0.44,
    floatAmp: 0.16,
    rotSpeed: [0.06, 0.08, -0.05],
    phase: 3.1,
  },
  // Slender luminous crystal spike crossing lower-right behind hero
  {
    id: 'lower-spike',
    geometryType: 'splinter',
    position: [2.75, -1.75, 0.45],
    rotation: [0.22, 0.38, -0.36],
    scale: [0.28, 1.15, 0.26],
    color: '#c4b5fd',
    emissive: '#818cf8',
    emissiveIntensity: 0.5,
    edgeColor: '#fff1e6',
    edgeOpacity: 0.85,
    metalness: 0.35,
    roughness: 0.08,
    opacity: 0.68,
    floatSpeed: 0.58,
    floatAmp: 0.14,
    rotSpeed: [0.02, 0.14, -0.03],
    phase: 4.0,
  },
  // Small bright floating gem between hero and splinter
  {
    id: 'accent-gem',
    geometryType: 'miniGem',
    position: [3.15, 0.35, 0.75],
    rotation: [0.5, 0.8, 0.2],
    scale: [0.28, 0.36, 0.26],
    color: '#e0e7ff',
    emissive: '#c084fc',
    emissiveIntensity: 0.55,
    edgeColor: '#ffd9c2',
    edgeOpacity: 0.85,
    metalness: 0.45,
    roughness: 0.09,
    opacity: 0.78,
    floatSpeed: 0.75,
    floatAmp: 0.22,
    rotSpeed: [0.18, 0.24, 0.12],
    phase: 5.2,
  },
  // Dark mineral floating rock fragment — upper-right background
  {
    id: 'rock-top-right',
    geometryType: 'rock',
    position: [4.15, 1.18, -1.3],
    rotation: [0.4, 0.9, -0.3],
    scale: [0.72, 0.55, 0.62],
    color: '#1b1830',
    emissive: '#2e1a4a',
    emissiveIntensity: 0.22,
    edgeColor: '#8b74b8',
    edgeOpacity: 0.22,
    metalness: 0.32,
    roughness: 0.72,
    opacity: 0.96,
    floatSpeed: 0.32,
    floatAmp: 0.12,
    rotSpeed: [0.04, 0.05, 0.02],
    phase: 0.7,
  },
  // Dark mineral floating cube/slab — lower-center-left
  {
    id: 'rock-bottom-mid',
    geometryType: 'rock',
    position: [-0.25, -2.05, -0.25],
    rotation: [0.32, -0.52, 0.28],
    scale: [0.95, 0.72, 0.82],
    color: '#141226',
    emissive: '#1e1b4b',
    emissiveIntensity: 0.25,
    edgeColor: '#7c6cc4',
    edgeOpacity: 0.25,
    metalness: 0.42,
    roughness: 0.62,
    opacity: 0.95,
    floatSpeed: 0.28,
    floatAmp: 0.1,
    rotSpeed: [-0.03, 0.06, 0.01],
    phase: 2.8,
  },
  // Tiny distant obsidian shard — far left atmosphere
  {
    id: 'rock-far-left',
    geometryType: 'miniGem',
    position: [-0.75, 0.7, -2.4],
    rotation: [0.8, 0.2, 0.4],
    scale: [0.22, 0.28, 0.2],
    color: '#2d2654',
    emissive: '#581c87',
    emissiveIntensity: 0.35,
    edgeColor: '#d8b4fe',
    edgeOpacity: 0.38,
    metalness: 0.5,
    roughness: 0.28,
    opacity: 0.8,
    floatSpeed: 0.48,
    floatAmp: 0.15,
    rotSpeed: [0.08, -0.12, 0.06],
    phase: 3.9,
  },
];

function createShardGeometry(type: ShardConfig['geometryType']): THREE.BufferGeometry {
  switch (type) {
    case 'heroShard': {
      // Elongated asymmetric faceted bipyramid (matching focal crystal silhouette)
      const geo = new THREE.OctahedronGeometry(1, 0);
      const pos = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);
        if (y > 0.5) {
          y = 1.25;
          x = 0.22;
          z = 0.08;
        } else if (y < -0.5) {
          y = -1.08;
          x = -0.16;
          z = -0.05;
        } else {
          // Slightly skew waist for razor-sharp asymmetric facets
          x *= 0.92;
          z *= 0.78;
          if (x > 0) y += 0.14;
          if (x < 0) y -= 0.1;
        }
        pos.setXYZ(i, x, y, z);
      }
      geo.computeVertexNormals();
      return geo;
    }
    case 'bipyramid': {
      const geo = new THREE.DodecahedronGeometry(0.92, 0);
      geo.computeVertexNormals();
      return geo;
    }
    case 'splinter': {
      const geo = new THREE.ConeGeometry(0.55, 2.2, 4, 1);
      const pos = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        if (y > 0.8) {
          pos.setX(i, pos.getX(i) + 0.18);
        }
      }
      geo.computeVertexNormals();
      return geo;
    }
    case 'rightPrism': {
      const geo = new THREE.OctahedronGeometry(0.95, 0);
      const pos = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        pos.setXYZ(i, x * 1.15, y * 0.88, z * 0.75 + (x > 0 ? 0.12 : -0.08));
      }
      geo.computeVertexNormals();
      return geo;
    }
    case 'rock': {
      const geo = new THREE.IcosahedronGeometry(0.82, 0);
      const pos = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const n = 1 + 0.18 * Math.sin(x * 5 + y * 3) + 0.12 * Math.cos(z * 4 - x * 2);
        pos.setXYZ(i, x * n, y * n * 0.86, z * n);
      }
      geo.computeVertexNormals();
      return geo;
    }
    case 'miniGem':
    default: {
      const geo = new THREE.OctahedronGeometry(0.85, 0);
      geo.computeVertexNormals();
      return geo;
    }
  }
}

/**
 * Generates a lightweight procedural studio environment map (no external HDR download).
 * Gives iridescent crystals crisp cobalt-blue, amethyst-violet, and warm peach/gold reflections.
 */
function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Deep midnight base
    const base = ctx.createLinearGradient(0, 0, 256, 128);
    base.addColorStop(0, '#07081a');
    base.addColorStop(0.5, '#131036');
    base.addColorStop(1, '#080514');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 256, 128);

    const paintLight = (x: number, y: number, r: number, inner: string, outer: string) => {
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, inner);
      g.addColorStop(1, outer);
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };

    // Cool sapphire & cyan key softbox (left-top)
    paintLight(56, 28, 60, 'rgba(130, 190, 255, 1)', 'rgba(60, 100, 255, 0)');
    // Vibrant amethyst / magenta rim (mid-left / lower)
    paintLight(92, 92, 66, 'rgba(200, 95, 255, 0.95)', 'rgba(120, 40, 220, 0)');
    // Warm rose-gold / peach specular softbox (right) — signature glint from reference image
    paintLight(198, 44, 58, 'rgba(255, 200, 155, 1)', 'rgba(220, 110, 90, 0)');
    // Crisp white streak highlight
    paintLight(140, 20, 28, 'rgba(255, 248, 240, 0.9)', 'rgba(255, 248, 240, 0)');

    const envTexture = new THREE.CanvasTexture(canvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    envTexture.colorSpace = THREE.SRGBColorSpace;

    const pmrem = new THREE.PMREMGenerator(gl);
    const renderTarget = pmrem.fromEquirectangular(envTexture);
    scene.environment = renderTarget.texture;

    return () => {
      scene.environment = null;
      envTexture.dispose();
      renderTarget.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function CrystalMesh({
  config,
  reducedMotion,
}: {
  config: ShardConfig;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { geometry, edgeGeometry } = useMemo(() => {
    const geo = createShardGeometry(config.geometryType);
    const edges = new THREE.EdgesGeometry(geo, 18);
    return { geometry: geo, edgeGeometry: edges };
  }, [config.geometryType]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      edgeGeometry.dispose();
    };
  }, [geometry, edgeGeometry]);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group || reducedMotion) return;
    const t = clock.getElapsedTime();

    group.position.x = config.position[0] + Math.sin(t * config.floatSpeed * 0.65 + config.phase) * config.floatAmp * 0.55;
    group.position.y = config.position[1] + Math.sin(t * config.floatSpeed + config.phase) * config.floatAmp;
    group.rotation.x = config.rotation[0] + Math.sin(t * config.floatSpeed * 0.5 + config.phase) * config.rotSpeed[0] * 1.8;
    group.rotation.y = config.rotation[1] + t * config.rotSpeed[1];
    group.rotation.z = config.rotation[2] + Math.cos(t * config.floatSpeed * 0.45 + config.phase) * config.rotSpeed[2] * 2.2;
  });

  const isRock = config.geometryType === 'rock';

  return (
    <group
      ref={groupRef}
      position={config.position}
      rotation={config.rotation}
      scale={config.scale}
    >
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={config.color}
          emissive={config.emissive}
          emissiveIntensity={config.emissiveIntensity}
          metalness={config.metalness}
          roughness={config.roughness}
          flatShading
          transparent={config.opacity < 1}
          opacity={config.opacity}
          clearcoat={isRock ? 0.12 : 1}
          clearcoatRoughness={isRock ? 0.5 : 0.08}
          iridescence={isRock ? 0.15 : 1}
          iridescenceIOR={1.85}
          iridescenceThicknessRange={[180, 580]}
          envMapIntensity={isRock ? 0.9 : 2.1}
        />
      </mesh>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial
          color={config.edgeColor}
          transparent
          opacity={config.edgeOpacity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

/**
 * Swirling amber-peach, rose-violet, and ice-blue stardust particles
 * matching the glowing bokeh embers in the reference artwork.
 */
function StardustField({ reducedMotion, count }: { reducedMotion: boolean; count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, texture } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#ffb58a'), // warm peach-gold embers
      new THREE.Color('#f79bd3'), // soft rose-violet
      new THREE.Color('#a78bfa'), // amethyst violet
      new THREE.Color('#7dd3fc'), // electric sky blue
      new THREE.Color('#fff4ea'), // warm star white
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Concentrate stardust around right & center-bottom behind the hero crystal
      const angle = (Math.random() - 0.5) * Math.PI * 1.9;
      const radius = 0.8 + Math.pow(Math.random(), 0.72) * 4.8;
      positions[i3] = 2.1 + Math.cos(angle) * radius * 0.95 + (Math.random() - 0.5) * 1.4;
      positions[i3 + 1] = Math.sin(angle) * radius * 0.68 + (Math.random() - 0.5) * 2.2;
      positions[i3 + 2] = -2.8 + Math.random() * 4.2;

      const c = palette[Math.floor(Math.random() * palette.length)];
      const brightness = 0.55 + Math.random() * 0.5;
      colors[i3] = c.r * brightness;
      colors[i3 + 1] = c.g * brightness;
      colors[i3 + 2] = c.b * brightness;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Soft glowing circular dot texture
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.28, 'rgba(255,255,255,0.72)');
      grad.addColorStop(0.7, 'rgba(255,255,255,0.12)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const tex = new THREE.CanvasTexture(canvas);

    return { geometry: geo, texture: tex };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      texture.dispose();
    };
  }, [geometry, texture]);

  useFrame(({ clock }) => {
    const pts = pointsRef.current;
    if (!pts || reducedMotion) return;
    const t = clock.getElapsedTime();
    pts.rotation.y = t * 0.025;
    pts.rotation.z = Math.sin(t * 0.08) * 0.05;
    pts.position.y = Math.sin(t * 0.22) * 0.14;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.14}
        map={texture}
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Smooth pointer-driven parallax rig and gentle camera shift.
 * Keeps the hero crystal cluster offset toward the right on wide screens.
 */
function SceneRig({
  reducedMotion,
  isCompact,
  scrollProgressRef,
}: {
  reducedMotion: boolean;
  isCompact: boolean;
  scrollProgressRef?: MutableRefObject<number>;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { camera } = useThree();

  useEffect(() => {
    if (reducedMotion || isCompact) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion, isCompact]);

  useFrame((_, delta) => {
    const rig = rigRef.current;
    if (!rig) return;

    const scroll = reducedMotion ? 0 : (scrollProgressRef?.current ?? 0);
    const baseOffsetX = isCompact ? -1.45 : -0.1;
    const baseScale = isCompact ? 0.68 : 1;
    const step = Math.min(delta * 3.5, 1);

    // Subtle scroll-linked depth journey: crystals drift upward, tilt, and recede slightly
    const scrollY = scroll * 1.35;
    const scrollRotY = scroll * 0.65;
    const scrollRotZ = -scroll * 0.14;
    const targetCamZ = 7.6 + scroll * 1.6;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, step);

    if (reducedMotion || isCompact) {
      rig.position.x = THREE.MathUtils.lerp(rig.position.x, baseOffsetX, step);
      rig.position.y = THREE.MathUtils.lerp(rig.position.y, scrollY * 0.6, step);
      rig.rotation.y = THREE.MathUtils.lerp(rig.rotation.y, scrollRotY * 0.45, step);
      rig.scale.setScalar(baseScale);
      return;
    }

    const targetRotY = pointer.current.x * 0.14 + scrollRotY;
    const targetRotX = pointer.current.y * 0.08;
    const targetX = baseOffsetX - pointer.current.x * 0.28 + scroll * 0.35;
    const targetY = pointer.current.y * 0.16 + scrollY;

    rig.rotation.y = THREE.MathUtils.lerp(rig.rotation.y, targetRotY, step);
    rig.rotation.x = THREE.MathUtils.lerp(rig.rotation.x, targetRotX, step);
    rig.rotation.z = THREE.MathUtils.lerp(rig.rotation.z, scrollRotZ, step);
    rig.position.x = THREE.MathUtils.lerp(rig.position.x, targetX, step);
    rig.position.y = THREE.MathUtils.lerp(rig.position.y, targetY, step);
    rig.scale.setScalar(baseScale);
  });

  const particleCount = isCompact ? 110 : 240;

  return (
    <group ref={rigRef}>
      <StardustField reducedMotion={reducedMotion} count={particleCount} />
      {CRYSTAL_SHARDS.map((shard) => (
        <CrystalMesh key={shard.id} config={shard} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; onError?: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    setMatches(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export interface CrystalScene3DProps {
  scrollProgressRef?: MutableRefObject<number>;
  onReady?: () => void;
  onUnavailable?: () => void;
}

export function CrystalScene3D({
  scrollProgressRef,
  onReady,
  onUnavailable,
}: CrystalScene3DProps = {}) {
  const reducedMotion = useReducedMotion();
  const isCompact = useMediaQuery('(max-width: 768px)');
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return null;
  }

  return (
    <WebGLErrorBoundary fallback={null} onError={onUnavailable}>
      <Canvas
        dpr={[1, isCompact ? 1.25 : 1.75]}
        camera={{ position: [0, 0, 7.6], fov: 40, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
            onUnavailable?.();
          };
          canvas.addEventListener('webglcontextlost', handleLost, false);
          onReady?.();
        }}
        className="h-full w-full"
      >
        <StudioEnvironment />

        {/* Atmospheric cosmic fog blending distant fragments into obsidian */}
        <fogExp2 attach="fog" args={['#05050a', 0.068]} />

        {/* Cinematic 3-point dichroic lighting matching the reference image */}
        <ambientLight intensity={0.28} color="#282356" />
        <directionalLight position={[-5, 5, 5]} intensity={2.6} color="#6ea8ff" />
        <directionalLight position={[6, 2.5, 3]} intensity={2.8} color="#ffb98e" />
        <pointLight position={[-1.5, -2.5, 2.5]} intensity={14} distance={14} color="#a855f7" />
        <pointLight position={[3.8, -1.8, 1.5]} intensity={11} distance={12} color="#f59e72" />
        <pointLight position={[1.8, 3.2, -1]} intensity={12} distance={14} color="#60a5fa" />

        <SceneRig
          reducedMotion={reducedMotion}
          isCompact={isCompact}
          scrollProgressRef={scrollProgressRef}
        />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
