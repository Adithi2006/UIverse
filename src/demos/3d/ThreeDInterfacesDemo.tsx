import { Component, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DemoSegmented, DemoShell, DemoSlider, DemoSwitch } from '../DemoControls';

type ShapeType = 'octahedron' | 'torusKnot' | 'icosahedron';

class CanvasFallbackBoundary extends Component<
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

function InteractiveMesh({
  shape,
  speed,
  zoom,
  wireframe,
  dragTargetRef,
  reduced,
}: {
  shape: ShapeType;
  speed: number;
  zoom: number;
  wireframe: boolean;
  dragTargetRef: React.MutableRefObject<{ x: number; y: number }>;
  reduced: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const spinRef = useRef({ x: 0, y: 0 });
  const dragSmoothRef = useRef({ x: 0, y: 0 });

  useFrame((_, delta) => {
    const m = ref.current;
    if (!m) return;
    const step = Math.min(delta, 0.05);
    if (!reduced) {
      spinRef.current.y += step * speed * 0.65;
      spinRef.current.x += step * speed * 0.25;
    }
    dragSmoothRef.current.x += (dragTargetRef.current.x - dragSmoothRef.current.x) * 0.12;
    dragSmoothRef.current.y += (dragTargetRef.current.y - dragSmoothRef.current.y) * 0.12;

    m.rotation.y = spinRef.current.y + dragSmoothRef.current.x;
    m.rotation.x = spinRef.current.x + dragSmoothRef.current.y;

    const targetScale = 0.65 + (zoom / 100) * 0.8;
    const next = m.scale.x + (targetScale - m.scale.x) * 0.12;
    m.scale.setScalar(next);
  });

  return (
    <mesh ref={ref}>
      {shape === 'octahedron' && <octahedronGeometry args={[1.35, 0]} />}
      {shape === 'torusKnot' && <torusKnotGeometry args={[0.92, 0.3, 110, 16]} />}
      {shape === 'icosahedron' && <icosahedronGeometry args={[1.3, 0]} />}
      <meshPhysicalMaterial
        color="#7c3aed"
        emissive="#1e1b4b"
        emissiveIntensity={0.45}
        metalness={0.55}
        roughness={0.14}
        iridescence={1}
        iridescenceIOR={1.7}
        wireframe={wireframe}
        flatShading={shape !== 'torusKnot'}
      />
    </mesh>
  );
}

const INITIAL = {
  shape: 'octahedron' as ShapeType,
  speed: 1.0,
  zoom: 65,
  wireframe: false,
};

export function ThreeDInterfacesDemo() {
  const [shape, setShape] = useState<ShapeType>(INITIAL.shape);
  const [speed, setSpeed] = useState(INITIAL.speed);
  const [zoom, setZoom] = useState(INITIAL.zoom);
  const [wireframe, setWireframe] = useState(INITIAL.wireframe);
  const dragTargetRef = useRef({ x: 0, y: 0 });
  const dragBaseRef = useRef<{ startX: number; startY: number; baseX: number; baseY: number } | null>(null);
  const reduced = useReducedMotion();

  const handleReset = () => {
    setShape(INITIAL.shape);
    setSpeed(INITIAL.speed);
    setZoom(INITIAL.zoom);
    setWireframe(INITIAL.wireframe);
    dragTargetRef.current = { x: 0, y: 0 };
  };

  return (
    <DemoShell
      title="Interactive 3D Object Lab"
      subtitle="Drag across the stage to orbit the mesh, switch geometries, tune rotation speed, zoom, or wireframe."
      onReset={handleReset}
      stageClassName="p-0 sm:p-0"
      stage={
        <div
          onPointerDown={(e) => {
            dragBaseRef.current = {
              startX: e.clientX,
              startY: e.clientY,
              baseX: dragTargetRef.current.x,
              baseY: dragTargetRef.current.y,
            };
          }}
          onPointerMove={(e) => {
            const base = dragBaseRef.current;
            if (!base) return;
            dragTargetRef.current = {
              x: base.baseX + (e.clientX - base.startX) * 0.012,
              y: base.baseY + (e.clientY - base.startY) * 0.012,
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
          className="relative h-96 w-full cursor-grab touch-none overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.22),#04040c_72%)] active:cursor-grabbing"
        >
          <CanvasFallbackBoundary
            fallback={
              <div className="flex h-full items-center justify-center p-6 text-center text-sm text-(--color-text-secondary)">
                WebGL is unavailable on this device. Try enabling hardware acceleration to
                inspect the interactive 3D mesh.
              </div>
            }
          >
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.6], fov: 42 }}>
              <ambientLight intensity={0.45} color="#c4b5fd" />
              <directionalLight position={[4, 5, 5]} intensity={2.4} color="#7dd3fc" />
              <directionalLight position={[-4, -2, 3]} intensity={1.8} color="#f6b392" />
              <pointLight position={[0, 2, 2]} intensity={8} color="#a855f7" />
              <InteractiveMesh
                shape={shape}
                speed={speed}
                zoom={zoom}
                wireframe={wireframe}
                dragTargetRef={dragTargetRef}
                reduced={reduced}
              />
            </Canvas>
          </CanvasFallbackBoundary>
          <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[0.68rem] text-(--color-text-muted)">
            Drag to rotate · Three.js + React Three Fiber
          </span>
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="3D Geometry"
            value={shape}
            onChange={setShape}
            options={[
              { value: 'octahedron', label: 'Crystal' },
              { value: 'torusKnot', label: 'Torus Knot' },
              { value: 'icosahedron', label: 'Icosahedron' },
            ]}
          />
          <DemoSlider
            id="t3d-speed"
            label="Rotation Speed"
            value={speed}
            min={0}
            max={3}
            step={0.1}
            unit="x"
            onChange={setSpeed}
          />
          <DemoSlider
            id="t3d-zoom"
            label="Zoom Scale"
            value={zoom}
            min={15}
            max={120}
            unit="%"
            onChange={setZoom}
          />
          <DemoSwitch
            id="t3d-wireframe"
            label="Wireframe Mode"
            checked={wireframe}
            onChange={setWireframe}
          />
        </>
      }
    />
  );
}
