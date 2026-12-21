import { Component, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DemoSegmented, DemoShell, DemoSlider, DemoSwitch } from '../DemoControls';

type Mood = 'cosmic' | 'aurora' | 'dusk';

const MOODS: Record<Mood, { fog: string; key: string; rim: string; bg: string }> = {
  cosmic: { fog: '#070618', key: '#7dd3fc', rim: '#a855f7', bg: 'from-[#07061a] via-[#170f38] to-[#04040c]' },
  aurora: { fog: '#04121f', key: '#34d399', rim: '#38bdf8', bg: 'from-[#04121f] via-[#0c2640] to-[#04050b]' },
  dusk: { fog: '#16091e', key: '#f6b392', rim: '#c084fc', bg: 'from-[#16091e] via-[#2c1238] to-[#06040a]' },
};

class ImmersiveBoundary extends Component<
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

function FloatingWorld({
  mood,
  fogDensity,
  drift,
  reduced,
}: {
  mood: Mood;
  fogDensity: number;
  drift: boolean;
  reduced: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const items = [
    { pos: [0, 0.2, 0] as [number, number, number], s: 1.0, rot: [0.3, 0.4, 0.2] as [number, number, number] },
    { pos: [-2.4, 0.9, -1.6] as [number, number, number], s: 0.65, rot: [0.6, 0.2, -0.3] as [number, number, number] },
    { pos: [2.5, -0.5, -1.2] as [number, number, number], s: 0.72, rot: [-0.2, 0.8, 0.4] as [number, number, number] },
    { pos: [-1.4, -1.1, 1.2] as [number, number, number], s: 0.42, rot: [0.5, -0.4, 0.1] as [number, number, number] },
    { pos: [1.6, 1.3, -2.5] as [number, number, number], s: 0.5, rot: [0.1, 0.3, 0.7] as [number, number, number] },
  ];

  useFrame(({ clock, camera }) => {
    if (!groupRef.current || reduced) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.12;
    if (drift) {
      camera.position.x = Math.sin(t * 0.28) * 1.1;
      camera.position.y = Math.cos(t * 0.22) * 0.45;
      camera.lookAt(0, 0, 0);
    }
  });

  const m = MOODS[mood];

  return (
    <>
      <fogExp2 attach="fog" args={[m.fog, fogDensity / 100]} />
      <ambientLight intensity={0.35} color={m.rim} />
      <directionalLight position={[4, 5, 4]} intensity={2.6} color={m.key} />
      <pointLight position={[-3, -2, 2]} intensity={14} color={m.rim} />
      <group ref={groupRef}>
        {items.map((item, i) => (
          <mesh key={i} position={item.pos} scale={item.s} rotation={item.rot}>
            {i === 0 ? (
              <octahedronGeometry args={[1, 0]} />
            ) : (
              <dodecahedronGeometry args={[0.85, 0]} />
            )}
            <meshPhysicalMaterial
              color={i === 0 ? '#6366f1' : '#312e81'}
              emissive={m.rim}
              emissiveIntensity={i === 0 ? 0.35 : 0.18}
              metalness={0.55}
              roughness={0.18}
              flatShading
              iridescence={1}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

const INITIAL = {
  mood: 'cosmic' as Mood,
  fog: 14,
  drift: true,
};

export function ImmersiveEnvironmentDemo() {
  const [mood, setMood] = useState<Mood>(INITIAL.mood);
  const [fog, setFog] = useState(INITIAL.fog);
  const [drift, setDrift] = useState(INITIAL.drift);
  const reduced = useReducedMotion();

  const handleReset = () => {
    setMood(INITIAL.mood);
    setFog(INITIAL.fog);
    setDrift(INITIAL.drift);
  };

  return (
    <DemoShell
      title="Atmospheric 3D World"
      subtitle="Switch lighting moods, adjust exponential fog depth, and toggle cinematic camera drift."
      onReset={handleReset}
      stageClassName="p-0 sm:p-0"
      stage={
        <div
          className={`relative h-96 w-full overflow-hidden bg-linear-to-b ${MOODS[mood].bg}`}
        >
          <ImmersiveBoundary
            fallback={
              <div className="flex h-full items-center justify-center p-6 text-sm text-(--color-text-secondary)">
                WebGL is unavailable on this device.
              </div>
            }
          >
            <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.8], fov: 42 }}>
              <FloatingWorld mood={mood} fogDensity={fog} drift={drift} reduced={reduced} />
            </Canvas>
          </ImmersiveBoundary>
          <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[0.68rem] text-white/75">
            Mood: {mood} · Exponential Depth Fog
          </span>
        </div>
      }
      controls={
        <>
          <DemoSegmented
            label="Lighting Mood"
            value={mood}
            onChange={setMood}
            options={[
              { value: 'cosmic', label: 'Cosmic' },
              { value: 'aurora', label: 'Aurora' },
              { value: 'dusk', label: 'Rose Dusk' },
            ]}
          />
          <DemoSlider
            id="imm-fog"
            label="Atmospheric Fog"
            value={fog}
            min={0}
            max={34}
            onChange={setFog}
          />
          <DemoSwitch
            id="imm-drift"
            label="Camera Orbit Drift"
            checked={drift}
            onChange={setDrift}
          />
        </>
      }
    />
  );
}
