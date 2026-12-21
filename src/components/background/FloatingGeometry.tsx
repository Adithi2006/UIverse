import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createRoundedFrameGeometry(
  width: number,
  height: number,
  thickness: number,
  radius: number,
  depth: number
): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw * 0.45, hh * 0.45);

  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const ihw = hw - thickness;
  const ihh = hh - thickness;
  const ir = Math.max(0.02, r - thickness * 0.65);

  const hole = new THREE.Path();
  hole.moveTo(-ihw + ir, -ihh);
  hole.lineTo(ihw - ir, -ihh);
  hole.quadraticCurveTo(ihw, -ihh, ihw, -ihh + ir);
  hole.lineTo(ihw, ihh - ir);
  hole.quadraticCurveTo(ihw, ihh, ihw - ir, ihh);
  hole.lineTo(-ihw + ir, ihh);
  hole.quadraticCurveTo(-ihw, ihh, -ihw, ihh - ir);
  hole.lineTo(-ihw, -ihh + ir);
  hole.quadraticCurveTo(-ihw, -ihh, -ihw + ir, -ihh);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: depth * 0.2,
    bevelSize: depth * 0.16,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

interface MotionProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  floatSpeed?: number;
  floatAmp?: number;
  driftAmpX?: number;
  driftAmpZ?: number;
  scalePulse?: number;
  parallaxFactor?: number;
  rotSpeed?: [number, number, number];
  phase?: number;
  reduced?: boolean;
}

/**
 * Thick rounded neon-violet/electric-blue rectangular frame inspired directly
 * by the futuristic geometric reference image.
 */
export function GlassFrame({
  position,
  rotation = [0, 0, 0],
  width = 2.4,
  height = 2.4,
  thickness = 0.18,
  radius = 0.34,
  depth = 0.12,
  color = '#c4b5fd',
  emissive = '#8b5cf6',
  emissiveIntensity = 0.85,
  opacity = 0.72,
  floatSpeed = 0.38,
  floatAmp = 0.16,
  driftAmpX = 0.08,
  driftAmpZ = 0,
  scalePulse = 0,
  parallaxFactor = 0,
  rotSpeed = [0.04, 0.08, 0.02],
  phase = 0,
  reduced = false,
}: MotionProps & {
  width?: number;
  height?: number;
  thickness?: number;
  radius?: number;
  depth?: number;
  color?: string;
  emissive?: string;
  emissiveIntensity?: number;
  opacity?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const { frameGeo, paneGeo } = useMemo(() => {
    const f = createRoundedFrameGeometry(width, height, thickness, radius, depth);
    const p = new THREE.PlaneGeometry(width - thickness * 1.4, height - thickness * 1.4);
    return { frameGeo: f, paneGeo: p };
  }, [width, height, thickness, radius, depth]);

  useEffect(() => {
    return () => {
      frameGeo.dispose();
      paneGeo.dispose();
    };
  }, [frameGeo, paneGeo]);

  useFrame(({ clock, pointer }, delta) => {
    const g = ref.current;
    if (!g || reduced) return;
    const t = clock.getElapsedTime();
    const step = Math.min(delta * 4.5, 1);

    const targetX =
      position[0] +
      Math.sin(t * floatSpeed * 0.72 + phase) * driftAmpX +
      pointer.x * parallaxFactor;
    const targetY =
      position[1] +
      Math.sin(t * floatSpeed + phase) * floatAmp +
      pointer.y * parallaxFactor * 0.75;
    const targetZ =
      position[2] +
      Math.cos(t * floatSpeed * 0.56 + phase * 1.3) * driftAmpZ;

    g.position.x = THREE.MathUtils.lerp(g.position.x, targetX, step);
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, step);
    g.position.z = THREE.MathUtils.lerp(g.position.z, targetZ, step);

    g.rotation.x = rotation[0] + Math.sin(t * floatSpeed * 0.52 + phase) * rotSpeed[0] * 2.1;
    g.rotation.y = rotation[1] + Math.cos(t * floatSpeed * 0.44 + phase) * rotSpeed[1] * 2.3;
    g.rotation.z = rotation[2] + Math.sin(t * floatSpeed * 0.38 + phase) * rotSpeed[2] * 2.0;

    if (scalePulse > 0) {
      const s = 1 + Math.sin(t * floatSpeed * 0.6 + phase) * scalePulse;
      g.scale.setScalar(s);
    }
  });

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh geometry={frameGeo}>
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          metalness={0.35}
          roughness={0.22}
          transparent
          opacity={opacity}
        />
      </mesh>
      {/* Inner translucent glass pane */}
      <mesh geometry={paneGeo}>
        <meshPhysicalMaterial
          color="#1e1b4b"
          emissive="#6d28d9"
          emissiveIntensity={0.14}
          transparent
          opacity={0.16}
          roughness={0.12}
          metalness={0.25}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/**
 * Floating transparent rectangular glass cube with crisp glowing outline edges.
 */
export function GlassCube({
  position,
  rotation = [0.2, 0.4, 0],
  size = [1.4, 1.4, 1.4],
  fillColor = '#312e81',
  edgeColor = '#93c5fd',
  edgeOpacity = 0.52,
  fillOpacity = 0.14,
  floatSpeed = 0.32,
  floatAmp = 0.15,
  driftAmpX = 0.08,
  driftAmpZ = 0,
  scalePulse = 0,
  parallaxFactor = 0,
  rotSpeed = [0.05, 0.09, 0.03],
  phase = 0,
  reduced = false,
}: MotionProps & {
  size?: [number, number, number];
  fillColor?: string;
  edgeColor?: string;
  edgeOpacity?: number;
  fillOpacity?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const { boxGeo, edgeGeo } = useMemo(() => {
    const b = new THREE.BoxGeometry(size[0], size[1], size[2]);
    const e = new THREE.EdgesGeometry(b);
    return { boxGeo: b, edgeGeo: e };
  }, [size[0], size[1], size[2]]);

  useEffect(() => {
    return () => {
      boxGeo.dispose();
      edgeGeo.dispose();
    };
  }, [boxGeo, edgeGeo]);

  useFrame(({ clock, pointer }, delta) => {
    const g = ref.current;
    if (!g || reduced) return;
    const t = clock.getElapsedTime();
    const step = Math.min(delta * 4.5, 1);

    const targetX =
      position[0] +
      Math.sin(t * floatSpeed * 0.68 + phase) * driftAmpX +
      pointer.x * parallaxFactor;
    const targetY =
      position[1] +
      Math.sin(t * floatSpeed + phase) * floatAmp +
      pointer.y * parallaxFactor * 0.75;
    const targetZ =
      position[2] +
      Math.sin(t * floatSpeed * 0.54 + phase * 1.2) * driftAmpZ;

    g.position.x = THREE.MathUtils.lerp(g.position.x, targetX, step);
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, step);
    g.position.z = THREE.MathUtils.lerp(g.position.z, targetZ, step);

    g.rotation.x = rotation[0] + t * rotSpeed[0];
    g.rotation.y = rotation[1] + t * rotSpeed[1];
    g.rotation.z = rotation[2] + t * rotSpeed[2];

    if (scalePulse > 0) {
      const s = 1 + Math.cos(t * floatSpeed * 0.62 + phase) * scalePulse;
      g.scale.setScalar(s);
    }
  });

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh geometry={boxGeo}>
        <meshPhysicalMaterial
          color={fillColor}
          transparent
          opacity={fillOpacity}
          roughness={0.14}
          metalness={0.3}
          depthWrite={false}
        />
      </mesh>
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial
          color={edgeColor}
          transparent
          opacity={edgeOpacity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

/**
 * Translucent glass sphere for 3D Lab & Playground scenes.
 */
export function FloatingSphere({
  position,
  radius = 0.75,
  color = '#6366f1',
  emissive = '#38bdf8',
  opacity = 0.34,
  floatSpeed = 0.42,
  floatAmp = 0.22,
  driftAmpX = 0.14,
  phase = 0,
  reduced = false,
}: MotionProps & {
  radius?: number;
  color?: string;
  emissive?: string;
  opacity?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => new THREE.SphereGeometry(radius, 28, 28), [radius]);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m || reduced) return;
    const t = clock.getElapsedTime();
    m.position.x = position[0] + Math.sin(t * floatSpeed * 0.7 + phase) * driftAmpX;
    m.position.y = position[1] + Math.cos(t * floatSpeed + phase) * floatAmp;
  });

  return (
    <mesh ref={ref} position={position} geometry={geo}>
      <meshPhysicalMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.22}
        roughness={0.12}
        metalness={0.42}
        iridescence={0.85}
        transparent
        opacity={opacity}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Thin glowing geometric ring.
 */
export function HologramRing({
  position,
  rotation = [Math.PI / 2.4, 0, 0],
  radius = 2.2,
  color = '#7dd3fc',
  opacity = 0.28,
  rotSpeed = [0.02, 0.04, 0.12],
  reduced = false,
}: MotionProps & { radius?: number; color?: string; opacity?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => new THREE.TorusGeometry(radius, 0.016, 10, 84), [radius]);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m || reduced) return;
    const t = clock.getElapsedTime();
    m.rotation.x = rotation[0] + Math.sin(t * 0.22) * rotSpeed[0];
    m.rotation.y = rotation[1] + t * rotSpeed[1];
    m.rotation.z = rotation[2] + t * rotSpeed[2];
  });

  return (
    <mesh ref={ref} position={position} rotation={rotation} geometry={geo}>
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Smooth flowing luminous ribbon (great for Playground & Learn scenes).
 */
export function LuminousRibbon({
  points,
  color = '#a78bfa',
  emissive = '#6366f1',
  radius = 0.055,
  opacity = 0.55,
  phase = 0,
  reduced = false,
}: {
  points: Array<[number, number, number]>;
  color?: string;
  emissive?: string;
  radius?: number;
  opacity?: number;
  phase?: number;
  reduced?: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
    );
    return new THREE.TubeGeometry(curve, 64, radius, 8, false);
  }, [points, radius]);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m || reduced) return;
    const t = clock.getElapsedTime();
    m.position.y = Math.sin(t * 0.35 + phase) * 0.22;
    m.rotation.z = Math.cos(t * 0.24 + phase) * 0.04;
  });

  return (
    <mesh ref={ref} geometry={geo}>
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.62}
        roughness={0.25}
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Sharp iridescent crystal octahedron for About & Home accents.
 */
export function CrystalShard({
  position,
  rotation = [0.2, 0.3, -0.2],
  scale = [1, 1.5, 0.9],
  color = '#6366f1',
  edgeColor = '#c4b5fd',
  floatSpeed = 0.38,
  floatAmp = 0.16,
  driftAmpX = 0,
  driftAmpZ = 0,
  scalePulse = 0,
  parallaxFactor = 0,
  rotSpeed = [0.05, 0.1, 0.03],
  phase = 0,
  reduced = false,
}: MotionProps & {
  scale?: [number, number, number];
  color?: string;
  edgeColor?: string;
}) {
  const ref = useRef<THREE.Group>(null);
  const { geo, edgeGeo } = useMemo(() => {
    const g = new THREE.OctahedronGeometry(0.85, 0);
    const e = new THREE.EdgesGeometry(g);
    return { geo: g, edgeGeo: e };
  }, []);

  useEffect(() => {
    return () => {
      geo.dispose();
      edgeGeo.dispose();
    };
  }, [geo, edgeGeo]);

  useFrame(({ clock, pointer }, delta) => {
    const g = ref.current;
    if (!g || reduced) return;
    const t = clock.getElapsedTime();
    const step = Math.min(delta * 4.5, 1);

    const targetX =
      position[0] +
      Math.cos(t * floatSpeed * 0.72 + phase) * driftAmpX +
      pointer.x * parallaxFactor;
    const targetY =
      position[1] +
      Math.sin(t * floatSpeed + phase) * floatAmp +
      pointer.y * parallaxFactor * 0.75;
    const targetZ =
      position[2] +
      Math.sin(t * floatSpeed * 0.58 + phase) * driftAmpZ;

    g.position.x = THREE.MathUtils.lerp(g.position.x, targetX, step);
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, step);
    g.position.z = THREE.MathUtils.lerp(g.position.z, targetZ, step);

    g.rotation.x = rotation[0] + t * rotSpeed[0];
    g.rotation.y = rotation[1] + t * rotSpeed[1];
    g.rotation.z = rotation[2] + t * rotSpeed[2];

    if (scalePulse > 0) {
      const pulse = 1 + Math.sin(t * floatSpeed * 0.65 + phase) * scalePulse;
      g.scale.set(scale[0] * pulse, scale[1] * pulse, scale[2] * pulse);
    }
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial
          color={color}
          emissive="#4c1d95"
          emissiveIntensity={0.28}
          metalness={0.5}
          roughness={0.14}
          iridescence={0.95}
          flatShading
          transparent
          opacity={0.58}
        />
      </mesh>
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial
          color={edgeColor}
          transparent
          opacity={0.62}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

/**
 * Architectural perspective grid lines (floor & optional ceiling) matching the
 * deep geometric wireframe perspective from the reference image.
 */
export function PerspectiveGrid({
  y = -3.4,
  size = 28,
  divisions = 18,
  color = '#3b82f6',
  secondaryColor = '#7c3aed',
  opacity = 0.24,
  ceiling = false,
}: {
  y?: number;
  size?: number;
  divisions?: number;
  color?: string;
  secondaryColor?: string;
  opacity?: number;
  ceiling?: boolean;
}) {
  const { floorGrid, ceilGrid } = useMemo(() => {
    const fg = new THREE.GridHelper(size, divisions, secondaryColor, color);
    const cg = new THREE.GridHelper(size, divisions, color, secondaryColor);
    const mats = [
      ...(Array.isArray(fg.material) ? fg.material : [fg.material]),
      ...(Array.isArray(cg.material) ? cg.material : [cg.material]),
    ];
    for (const m of mats) {
      m.transparent = true;
      m.opacity = opacity;
      m.depthWrite = false;
    }
    return { floorGrid: fg, ceilGrid: cg };
  }, [size, divisions, color, secondaryColor, opacity]);

  useEffect(() => {
    return () => {
      floorGrid.geometry.dispose();
      ceilGrid.geometry.dispose();
    };
  }, [floorGrid, ceilGrid]);

  return (
    <group>
      <primitive object={floorGrid} position={[0, y, -3]} />
      {ceiling && <primitive object={ceilGrid} position={[0, Math.abs(y) + 1.2, -3]} />}
    </group>
  );
}
