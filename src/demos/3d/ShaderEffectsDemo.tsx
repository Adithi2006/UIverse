import { Component, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DemoShell, DemoSlider } from '../DemoControls';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uDistortion;
  uniform float uScale;
  uniform float uShift;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv * uScale;
    vec2 m = uMouse * 0.45;
    float t = uTime;

    float wave1 = sin(uv.x * 2.2 + t + m.x * 4.0);
    float wave2 = cos(uv.y * 2.0 - t * 0.8 + m.y * 4.0);
    float warp = sin((uv.x + uv.y) * 1.8 + wave1 * uDistortion + wave2 * uDistortion - t * 0.6);

    vec3 deep = vec3(0.03, 0.03, 0.08);
    vec3 violet = vec3(0.55, 0.36, 0.96);
    vec3 blue = vec3(0.22, 0.74, 0.97);
    vec3 peach = vec3(0.96, 0.70, 0.57);

    float mixA = 0.5 + 0.5 * sin(warp * 2.0 + uShift);
    float mixB = 0.5 + 0.5 * cos(wave1 * 1.5 - warp + uShift * 0.6);

    vec3 col = mix(deep, violet, smoothstep(0.1, 0.9, mixA));
    col = mix(col, blue, smoothstep(0.35, 1.0, mixB) * 0.78);
    col = mix(col, peach, pow(max(0.0, sin(warp * 3.0 + t * 0.4)), 4.0) * 0.45);

    gl_FragColor = vec4(col, 1.0);
  }
`;

class ShaderBoundary extends Component<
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

function ShaderPlane({
  speed,
  distortion,
  scale,
  shift,
  mouseRef,
  reduced,
}: {
  speed: number;
  distortion: number;
  scale: number;
  shift: number;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  reduced: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 1.5 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uDistortion: { value: distortion },
      uScale: { value: scale },
      uShift: { value: shift },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((_, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    if (!reduced) {
      mat.uniforms.uTime.value += Math.min(delta, 0.05) * speed;
    }
    mat.uniforms.uMouse.value.lerp(
      new THREE.Vector2(mouseRef.current.x, mouseRef.current.y),
      0.08
    );
    mat.uniforms.uDistortion.value = distortion;
    mat.uniforms.uScale.value = scale;
    mat.uniforms.uShift.value = shift;
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
      />
    </mesh>
  );
}

const INITIAL = {
  speed: 1.0,
  distortion: 1.4,
  scale: 2.2,
  shift: 0.4,
};

export function ShaderEffectsDemo() {
  const [speed, setSpeed] = useState(INITIAL.speed);
  const [distortion, setDistortion] = useState(INITIAL.distortion);
  const [scale, setScale] = useState(INITIAL.scale);
  const [shift, setShift] = useState(INITIAL.shift);
  const mouseRef = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();

  const handleReset = () => {
    setSpeed(INITIAL.speed);
    setDistortion(INITIAL.distortion);
    setScale(INITIAL.scale);
    setShift(INITIAL.shift);
  };

  return (
    <DemoShell
      title="GLSL Liquid Aurora Shader"
      subtitle="Move your cursor over the shader surface and tune distortion, wave frequency, speed, and hue phase."
      onReset={handleReset}
      stageClassName="p-0 sm:p-0"
      stage={
        <div
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mouseRef.current = {
              x: (e.clientX - r.left) / r.width - 0.5,
              y: 0.5 - (e.clientY - r.top) / r.height,
            };
          }}
          className="relative h-96 w-full touch-none overflow-hidden bg-[#050512]"
        >
          <ShaderBoundary
            fallback={
              <div
                className="h-full w-full"
                style={{
                  backgroundImage:
                    'radial-gradient(60% 70% at 25% 30%, rgba(168,85,247,0.8), transparent 65%), radial-gradient(65% 75% at 75% 70%, rgba(56,189,248,0.75), transparent 65%)',
                }}
              />
            }
          >
            <Canvas dpr={[1, 1.5]} gl={{ antialias: false }}>
              <ShaderPlane
                speed={speed}
                distortion={distortion}
                scale={scale}
                shift={shift}
                mouseRef={mouseRef}
                reduced={reduced}
              />
            </Canvas>
          </ShaderBoundary>
          <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[0.68rem] text-white/80 drop-shadow">
            Real-time GLSL Fragment Shader · Move pointer to ripple
          </span>
        </div>
      }
      controls={
        <>
          <DemoSlider
            id="sh-speed"
            label="Flow Speed"
            value={speed}
            min={0}
            max={3}
            step={0.1}
            unit="x"
            onChange={setSpeed}
          />
          <DemoSlider
            id="sh-dist"
            label="Wave Distortion"
            value={distortion}
            min={0}
            max={3.5}
            step={0.1}
            onChange={setDistortion}
          />
          <DemoSlider
            id="sh-scale"
            label="Pattern Scale"
            value={scale}
            min={0.8}
            max={5}
            step={0.1}
            onChange={setScale}
          />
          <DemoSlider
            id="sh-shift"
            label="Color Phase Shift"
            value={shift}
            min={0}
            max={6.2}
            step={0.1}
            onChange={setShift}
          />
        </>
      }
    />
  );
}
