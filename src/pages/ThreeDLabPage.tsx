import { Component, Suspense, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ArrowRight, Box, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import type * as THREE from 'three';
import { FullscreenFrame } from '../components/common/FullscreenFrame';
import { Badge, Button, buttonStyles, Card, Heading, Text } from '../components/ui';
import { DemoSegmented, DemoSlider, DemoSwatches } from '../demos/DemoControls';
import { useReducedMotion } from '../hooks/useReducedMotion';

type LabObject = 'crystal' | 'torusKnot' | 'icosahedron' | 'dodecahedron' | 'torus';
type LabMaterial = 'iridescent' | 'chrome' | 'ceramic' | 'wireframe';
type LabEnvironment = 'dichroic' | 'aurora' | 'roseDusk';

const ENV_CONFIGS: Record<
  LabEnvironment,
  { label: string; fog: string; key: string; rim: string; fill: string; bg: string }
> = {
  dichroic: {
    label: 'Dichroic Studio',
    fog: '#06061a',
    key: '#7dd3fc',
    rim: '#f6b392',
    fill: '#8b5cf6',
    bg: 'radial-gradient(60% 65% at 50% 45%, rgba(124,58,237,0.28), #04040c 72%)',
  },
  aurora: {
    label: 'Cyan Aurora',
    fog: '#041222',
    key: '#34d399',
    rim: '#38bdf8',
    fill: '#6366f1',
    bg: 'radial-gradient(60% 65% at 50% 45%, rgba(56,189,248,0.25), #04060d 72%)',
  },
  roseDusk: {
    label: 'Rose Dusk',
    fog: '#16091f',
    key: '#ffd4b8',
    rim: '#c084fc',
    fill: '#f472b6',
    bg: 'radial-gradient(60% 65% at 50% 45%, rgba(244,114,182,0.22), #06040a 72%)',
  },
};

const COLOR_SWATCHES = [
  { value: '#8b5cf6', label: 'Electric Violet', color: '#8b5cf6' },
  { value: '#38bdf8', label: 'Neon Blue', color: '#38bdf8' },
  { value: '#c4b5fd', label: 'Soft Lavender', color: '#c4b5fd' },
  { value: '#f6b392', label: 'Rose Gold', color: '#f6b392' },
  { value: '#34d399', label: 'Emerald Cyan', color: '#34d399' },
];

class LabBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function LabScene({
  object,
  material,
  color,
  env,
  lighting,
  speed,
  zoom,
  dragTargetRef,
  reduced,
}: {
  object: LabObject;
  material: LabMaterial;
  color: string;
  env: LabEnvironment;
  lighting: number;
  speed: number;
  zoom: number;
  dragTargetRef: React.MutableRefObject<{ x: number; y: number }>;
  reduced: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const spinRef = useRef({ x: 0, y: 0 });
  const dragSmooth = useRef({ x: 0, y: 0 });

  useFrame(({ camera }, delta) => {
    const step = Math.min(delta, 0.05);
    if (meshRef.current) {
      if (!reduced) {
        spinRef.current.y += step * speed * 0.55;
        spinRef.current.x += step * speed * 0.2;
      }
      dragSmooth.current.x += (dragTargetRef.current.x - dragSmooth.current.x) * 0.1;
      dragSmooth.current.y += (dragTargetRef.current.y - dragSmooth.current.y) * 0.1;
      meshRef.current.rotation.y = spinRef.current.y + dragSmooth.current.x;
      meshRef.current.rotation.x = spinRef.current.x + dragSmooth.current.y;
    }
    if (ringRef.current && !reduced) {
      ringRef.current.rotation.z -= step * 0.25;
    }
    const targetZ = 5.4 / zoom;
    camera.position.z += (targetZ - camera.position.z) * 0.1;
  });

  const e = ENV_CONFIGS[env];
  const isWire = material === 'wireframe';
  const metalness = material === 'chrome' ? 0.94 : material === 'ceramic' ? 0.06 : 0.55;
  const roughness = material === 'ceramic' ? 0.88 : material === 'chrome' ? 0.1 : 0.14;

  return (
    <>
      <fogExp2 attach="fog" args={[e.fog, 0.06]} />
      <ambientLight intensity={lighting * 0.28} color={e.fill} />
      <directionalLight position={[5, 5, 5]} intensity={lighting * 1.1} color={e.key} />
      <directionalLight position={[-5, -2, 3]} intensity={lighting * 0.85} color={e.rim} />
      <pointLight position={[0, 2.5, 2]} intensity={lighting * 5} color={e.fill} />

      <mesh ref={meshRef}>
        {object === 'crystal' && <octahedronGeometry args={[1.45, 0]} />}
        {object === 'torusKnot' && <torusKnotGeometry args={[0.92, 0.28, 128, 20]} />}
        {object === 'icosahedron' && <icosahedronGeometry args={[1.38, 0]} />}
        {object === 'dodecahedron' && <dodecahedronGeometry args={[1.32, 0]} />}
        {object === 'torus' && <torusGeometry args={[1.15, 0.36, 28, 80]} />}
        <meshPhysicalMaterial
          color={color}
          emissive={e.fill}
          emissiveIntensity={material === 'ceramic' ? 0.06 : 0.2}
          metalness={metalness}
          roughness={roughness}
          iridescence={material === 'iridescent' ? 1 : 0}
          iridescenceIOR={1.85}
          wireframe={isWire}
          flatShading={object !== 'torusKnot' && object !== 'torus'}
        />
      </mesh>

      {/* Subtle orbiting reference ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.014, 12, 96]} />
        <meshBasicMaterial color={e.key} transparent opacity={0.35} />
      </mesh>
    </>
  );
}

/**
 * Phase 8 — Dedicated Interactive 3D Lab (`/3d-lab`).
 */
export function ThreeDLabPage() {
  const [object, setObject] = useState<LabObject>('crystal');
  const [material, setMaterial] = useState<LabMaterial>('iridescent');
  const [color, setColor] = useState('#8b5cf6');
  const [env, setEnv] = useState<LabEnvironment>('dichroic');
  const [lighting, setLighting] = useState(2.2);
  const [speed, setSpeed] = useState(0.9);
  const [zoom, setZoom] = useState(1.0);
  const dragTargetRef = useRef({ x: 0, y: 0 });
  const dragBaseRef = useRef<{ sx: number; sy: number; bx: number; by: number } | null>(null);
  const reduced = useReducedMotion();

  const handleReset = () => {
    setObject('crystal');
    setMaterial('iridescent');
    setColor('#8b5cf6');
    setEnv('dichroic');
    setLighting(2.2);
    setSpeed(0.9);
    setZoom(1.0);
    dragTargetRef.current = { x: 0, y: 0 };
  };

  return (
    <div className="w-full py-10 sm:py-14">
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x)">
        <header className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Badge variant="violet">Interactive WebGL · Three.js &amp; R3F</Badge>
            <Heading as="h1" size="display" gradient className="uiverse-title-glow mt-4">
              3D Lab
            </Heading>
            <Text variant="lead" className="mt-4 text-(--color-text-secondary)">
              Drag with mouse or touch to rotate, scroll or use zoom buttons to inspect
              sculptures, switch physical materials, and tune studio lighting rigs live.
            </Text>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/playground/3d-object"
              className={buttonStyles({ variant: 'primary', size: 'md' })}
            >
              <span>Export JSX in Playground</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/learn/3d-interfaces"
              className={buttonStyles({ variant: 'secondary', size: 'md' })}
            >
              Learn How It Works
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive 3D Stage */}
          <Card
            variant="glass"
            padding="none"
            className="overflow-hidden lg:col-span-8"
          >
            <FullscreenFrame title="UIverse 3D Lab">
              <div
                onWheel={(e) => {
                  e.preventDefault();
                  setZoom((z) =>
                    Math.max(0.55, Math.min(1.85, Number((z - e.deltaY * 0.001).toFixed(2))))
                  );
                }}
                onPointerDown={(e) => {
                  dragBaseRef.current = {
                    sx: e.clientX,
                    sy: e.clientY,
                    bx: dragTargetRef.current.x,
                    by: dragTargetRef.current.y,
                  };
                }}
                onPointerMove={(e) => {
                  const b = dragBaseRef.current;
                  if (!b) return;
                  dragTargetRef.current = {
                    x: b.bx + (e.clientX - b.sx) * 0.012,
                    y: b.by + (e.clientY - b.sy) * 0.012,
                  };
                }}
                onPointerUp={() => {
                  dragBaseRef.current = null;
                }}
                onPointerCancel={() => {
                  dragBaseRef.current = null;
                }}
                onPointerLeave={() => {
                  dragBaseRef.current = null;
                }}
                className="relative h-104 w-full cursor-grab touch-none transition-colors duration-500 active:cursor-grabbing sm:h-128"
                style={{ background: ENV_CONFIGS[env].bg }}
              >
                <LabBoundary
                  fallback={
                    <div className="flex h-full items-center justify-center p-6 text-center text-sm text-(--color-text-secondary)">
                      WebGL is unavailable on this device. Enable hardware acceleration to
                      explore the 3D Lab.
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center text-sm text-(--color-text-secondary)">
                        Initializing 3D Lab…
                      </div>
                    }
                  >
                    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 5.4], fov: 40 }}>
                      <LabScene
                        object={object}
                        material={material}
                        color={color}
                        env={env}
                        lighting={lighting}
                        speed={speed}
                        zoom={zoom}
                        dragTargetRef={dragTargetRef}
                        reduced={reduced}
                      />
                    </Canvas>
                  </Suspense>
                </LabBoundary>

                {/* Floating bottom HUD */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#05050a]/70 px-3 py-1.5 font-mono text-[0.68rem] text-(--color-text-secondary) backdrop-blur-md">
                    <Box className="h-3.5 w-3.5 text-accent-lavender" aria-hidden="true" />
                    Drag to rotate · Scroll to zoom
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Button
                      size="sm"
                      variant="icon"
                      aria-label="Zoom out"
                      onClick={() => setZoom((z) => Math.max(0.55, Number((z - 0.15).toFixed(2))))}
                      className="h-8 w-8 bg-[#05050a]/70 backdrop-blur-md"
                    >
                      <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                    <Button
                      size="sm"
                      variant="icon"
                      aria-label="Zoom in"
                      onClick={() => setZoom((z) => Math.min(1.85, Number((z + 0.15).toFixed(2))))}
                      className="h-8 w-8 bg-[#05050a]/70 backdrop-blur-md"
                    >
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </FullscreenFrame>
          </Card>

          {/* Controls Panel */}
          <Card variant="glass" padding="md" className="flex flex-col gap-5 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-display text-base font-semibold text-white">
                Scene Controls
              </h2>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleReset}
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                className="h-8 px-2.5 text-xs"
              >
                Reset
              </Button>
            </div>

            <DemoSegmented
              label="Geometry"
              value={object}
              onChange={setObject}
              options={[
                { value: 'crystal', label: 'Crystal' },
                { value: 'torusKnot', label: 'Torus Knot' },
                { value: 'icosahedron', label: 'Icosahedron' },
                { value: 'dodecahedron', label: 'Dodeca' },
                { value: 'torus', label: 'Torus' },
              ]}
            />

            <DemoSegmented
              label="Material Finish"
              value={material}
              onChange={setMaterial}
              options={[
                { value: 'iridescent', label: 'Iridescent' },
                { value: 'chrome', label: 'Chrome' },
                { value: 'ceramic', label: 'Ceramic' },
                { value: 'wireframe', label: 'Wireframe' },
              ]}
            />

            <DemoSwatches
              label="Surface Color"
              options={COLOR_SWATCHES}
              value={color}
              onChange={setColor}
            />

            <DemoSegmented
              label="Lighting & Environment"
              value={env}
              onChange={setEnv}
              options={[
                { value: 'dichroic', label: 'Dichroic' },
                { value: 'aurora', label: 'Aurora' },
                { value: 'roseDusk', label: 'Rose Dusk' },
              ]}
            />

            <DemoSlider
              id="lab-lighting"
              label="Light Intensity"
              value={lighting}
              min={0.5}
              max={4}
              step={0.1}
              onChange={setLighting}
            />

            <DemoSlider
              id="lab-speed"
              label="Auto-Rotate Speed"
              value={speed}
              min={0}
              max={2.5}
              step={0.1}
              unit="x"
              onChange={setSpeed}
            />

            <DemoSlider
              id="lab-zoom"
              label="Camera Zoom"
              value={zoom}
              min={0.55}
              max={1.85}
              step={0.05}
              unit="x"
              onChange={setZoom}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}
