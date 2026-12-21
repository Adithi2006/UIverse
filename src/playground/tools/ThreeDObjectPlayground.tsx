import { Component, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import { DemoSegmented, DemoSlider } from '../../demos/DemoControls';
import { useLocalState } from '../../hooks/useLocalState';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { StudioColorField, StudioShell } from '../StudioShell';

type ObjectType = 'octahedron' | 'torusKnot' | 'icosahedron' | 'dodecahedron';
type MaterialType = 'iridescent' | 'metallic' | 'matte' | 'wireframe';

interface ThreeDState {
  objectType: ObjectType;
  material: MaterialType;
  color: string;
  speed: number;
  zoom: number;
  lighting: number;
}

const DEFAULT_3D: ThreeDState = {
  objectType: 'octahedron',
  material: 'iridescent',
  color: '#8b5cf6',
  speed: 1.0,
  zoom: 1.0,
  lighting: 2.2,
};

class CanvasBoundary extends Component<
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

function CustomObject({
  state,
  dragTargetRef,
  reduced,
}: {
  state: ThreeDState;
  dragTargetRef: React.MutableRefObject<{ x: number; y: number }>;
  reduced: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const spinRef = useRef({ x: 0, y: 0 });
  const smoothDrag = useRef({ x: 0, y: 0 });

  useFrame((_, delta) => {
    const m = ref.current;
    if (!m) return;
    const step = Math.min(delta, 0.05);
    if (!reduced) {
      spinRef.current.y += step * state.speed * 0.6;
      spinRef.current.x += step * state.speed * 0.25;
    }
    smoothDrag.current.x += (dragTargetRef.current.x - smoothDrag.current.x) * 0.12;
    smoothDrag.current.y += (dragTargetRef.current.y - smoothDrag.current.y) * 0.12;
    m.rotation.y = spinRef.current.y + smoothDrag.current.x;
    m.rotation.x = spinRef.current.x + smoothDrag.current.y;
    const next = m.scale.x + (state.zoom - m.scale.x) * 0.12;
    m.scale.setScalar(next);
  });

  const isWire = state.material === 'wireframe';
  const metalness = state.material === 'metallic' ? 0.92 : state.material === 'matte' ? 0.08 : 0.55;
  const roughness = state.material === 'matte' ? 0.85 : state.material === 'metallic' ? 0.14 : 0.16;
  const iridescence = state.material === 'iridescent' ? 1 : 0;

  return (
    <mesh ref={ref}>
      {state.objectType === 'octahedron' && <octahedronGeometry args={[1.35, 0]} />}
      {state.objectType === 'torusKnot' && <torusKnotGeometry args={[0.9, 0.28, 120, 16]} />}
      {state.objectType === 'icosahedron' && <icosahedronGeometry args={[1.3, 0]} />}
      {state.objectType === 'dodecahedron' && <dodecahedronGeometry args={[1.25, 0]} />}
      <meshPhysicalMaterial
        color={state.color}
        metalness={metalness}
        roughness={roughness}
        iridescence={iridescence}
        wireframe={isWire}
        flatShading={state.objectType !== 'torusKnot'}
      />
    </mesh>
  );
}

export function ThreeDObjectPlayground() {
  const [state, setState] = useLocalState<ThreeDState>('uiverse-pg-3d', DEFAULT_3D);
  const [dragKey, setDragKey] = useState(0);
  const dragTargetRef = useRef({ x: 0, y: 0 });
  const dragBaseRef = useRef<{ sx: number; sy: number; bx: number; by: number } | null>(null);
  const reduced = useReducedMotion();

  const geoTag =
    state.objectType === 'octahedron'
      ? '<octahedronGeometry args={[1.35, 0]} />'
      : state.objectType === 'torusKnot'
        ? '<torusKnotGeometry args={[0.9, 0.28, 120, 16]} />'
        : state.objectType === 'icosahedron'
          ? '<icosahedronGeometry args={[1.3, 0]} />'
          : '<dodecahedronGeometry args={[1.25, 0]} />';

  const metalness = state.material === 'metallic' ? 0.92 : state.material === 'matte' ? 0.08 : 0.55;
  const roughness = state.material === 'matte' ? 0.85 : state.material === 'metallic' ? 0.14 : 0.16;

  const code = `<Canvas camera={{ position: [0, 0, 4.8], fov: 42 }}>
  <ambientLight intensity={${(state.lighting * 0.25).toFixed(2)}} />
  <directionalLight
    position={[4, 5, 5]}
    intensity={${state.lighting.toFixed(1)}}
    color="#7dd3fc"
  />
  <mesh scale={${state.zoom.toFixed(2)}}>
    ${geoTag}
    <meshPhysicalMaterial
      color="${state.color}"
      metalness={${metalness}}
      roughness={${roughness}}
      iridescence={${state.material === 'iridescent' ? 1 : 0}}
      wireframe={${state.material === 'wireframe'}}
    />
  </mesh>
</Canvas>`;

  const update = <K extends keyof ThreeDState>(key: K, val: ThreeDState[K]) =>
    setState((prev) => ({ ...prev, [key]: val }));

  const handleReset = () => {
    setState(DEFAULT_3D);
    dragTargetRef.current = { x: 0, y: 0 };
    setDragKey((k) => k + 1);
  };

  return (
    <StudioShell
      title="3D Object Playground"
      code={code}
      codeLabel="React Three Fiber JSX"
      onReset={handleReset}
      toolSlug="3d-object"
      currentState={state}
      defaultState={DEFAULT_3D}
      onLoadState={(data) => setState(data as unknown as ThreeDState)}
      previewClassName="p-0"
      preview={
        <div
          key={dragKey}
          onWheel={(e) => {
            e.preventDefault();
            setState((prev) => ({
              ...prev,
              zoom: Math.max(0.5, Math.min(1.6, Number((prev.zoom - e.deltaY * 0.001).toFixed(2)))),
            }));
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
          className="relative h-96 w-full cursor-grab touch-none bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.22),#04040c_72%)] active:cursor-grabbing"
        >
          <CanvasBoundary
            fallback={
              <div className="flex h-full items-center justify-center p-6 text-center text-sm text-(--color-text-secondary)">
                WebGL is unavailable on this device. Enable hardware acceleration to preview
                the interactive 3D object.
              </div>
            }
          >
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.8], fov: 42 }}>
              <ambientLight intensity={state.lighting * 0.25} color="#c4b5fd" />
              <directionalLight position={[4, 5, 5]} intensity={state.lighting} color="#7dd3fc" />
              <directionalLight
                position={[-4, -2, 3]}
                intensity={state.lighting * 0.7}
                color="#f6b392"
              />
              <CustomObject
                state={state}
                dragTargetRef={dragTargetRef}
                reduced={reduced}
              />
            </Canvas>
          </CanvasBoundary>
          <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[0.68rem] text-(--color-text-muted)">
            Drag to rotate · Scroll to zoom
          </span>
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Object Type"
            value={state.objectType}
            onChange={(v) => update('objectType', v)}
            options={[
              { value: 'octahedron', label: 'Crystal' },
              { value: 'torusKnot', label: 'Torus Knot' },
              { value: 'icosahedron', label: 'Icosa' },
              { value: 'dodecahedron', label: 'Dodeca' },
            ]}
          />
          <DemoSegmented
            label="Material Preset"
            value={state.material}
            onChange={(v) => update('material', v)}
            options={[
              { value: 'iridescent', label: 'Iridescent' },
              { value: 'metallic', label: 'Metallic' },
              { value: 'matte', label: 'Matte' },
              { value: 'wireframe', label: 'Wireframe' },
            ]}
          />
          <StudioColorField
            id="pg-3d-color"
            label="Object Color"
            value={state.color}
            onChange={(v) => update('color', v)}
          />
          <DemoSlider
            id="pg-3d-speed"
            label="Rotation Speed"
            value={state.speed}
            min={0}
            max={3}
            step={0.1}
            unit="x"
            onChange={(v) => update('speed', v)}
          />
          <DemoSlider
            id="pg-3d-zoom"
            label="Zoom Scale"
            value={state.zoom}
            min={0.5}
            max={1.6}
            step={0.05}
            unit="x"
            onChange={(v) => update('zoom', v)}
          />
          <DemoSlider
            id="pg-3d-light"
            label="Lighting Intensity"
            value={state.lighting}
            min={0.4}
            max={4}
            step={0.1}
            onChange={(v) => update('lighting', v)}
          />
        </>
      }
    />
  );
}
