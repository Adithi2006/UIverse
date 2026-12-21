import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleSystemProps {
  count?: number;
  spread?: [number, number, number];
  size?: number;
  opacity?: number;
  speed?: number;
  palette?: string[];
  multiLayer?: boolean;
  reduced?: boolean;
}

const DEFAULT_PALETTE = ['#c4b5fd', '#8b5cf6', '#38bdf8', '#818cf8', '#f8fafc'];

/**
 * Reusable depth-layered 3D particle system with soft radial glowing dots
 * in violet, purple, electric blue, lavender, and subtle white.
 */
export function ParticleSystem({
  count = 260,
  spread = [22, 13, 14],
  size = 0.14,
  opacity = 0.72,
  speed = 1,
  palette = DEFAULT_PALETTE,
  multiLayer = false,
  reduced = false,
}: ParticleSystemProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, texture, velocities, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const vels = new Float32Array(count * 3);
    const ph = new Float32Array(count);

    const parsedPalette = palette.map((hex) => new THREE.Color(hex));

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const z = -spread[2] * 0.65 + Math.random() * spread[2];
      positions[i3] = (Math.random() - 0.5) * spread[0];
      positions[i3 + 1] = (Math.random() - 0.5) * spread[1];
      positions[i3 + 2] = z;

      // Closer particles drift slightly faster for authentic parallax depth
      const depthFactor = 0.55 + Math.max(0, (z + spread[2] * 0.65) / spread[2]) * 0.9;
      vels[i3] = (Math.random() - 0.5) * 0.34 * depthFactor;
      vels[i3 + 1] = (0.14 + Math.random() * 0.28) * depthFactor;
      vels[i3 + 2] = (Math.random() - 0.5) * 0.22 * depthFactor;
      ph[i] = Math.random() * Math.PI * 2;

      const c = parsedPalette[i % parsedPalette.length];
      const bright = 0.45 + Math.random() * 0.55;
      colors[i3] = c.r * bright;
      colors[i3 + 1] = c.g * bright;
      colors[i3 + 2] = c.b * bright;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.28, 'rgba(255,255,255,0.68)');
      g.addColorStop(0.68, 'rgba(255,255,255,0.12)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
    }

    const tex = new THREE.CanvasTexture(canvas);
    return { geometry: geo, texture: tex, velocities: vels, phases: ph };
  }, [count, spread[0], spread[1], spread[2], palette]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      texture.dispose();
    };
  }, [geometry, texture]);

  useFrame(({ clock }, delta) => {
    const pts = pointsRef.current;
    if (!pts || reduced) return;
    const t = clock.getElapsedTime() * speed;

    if (!multiLayer) {
      pts.rotation.y = t * 0.018;
      pts.rotation.x = Math.sin(t * 0.05) * 0.025;
      pts.position.y = Math.sin(t * 0.14) * 0.18;
      return;
    }

    // Medium-speed multi-depth particle motion (zero per-frame allocations)
    const dt = Math.min(delta, 0.05) * speed;
    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const halfX = spread[0] * 0.5;
    const halfY = spread[1] * 0.5;
    const minZ = -spread[2] * 0.65;
    const maxZ = spread[2] * 0.35;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] += velocities[i3] * dt + Math.sin(t * 0.55 + phases[i]) * 0.004;
      arr[i3 + 1] += velocities[i3 + 1] * dt;
      arr[i3 + 2] += velocities[i3 + 2] * dt;

      if (arr[i3] > halfX) arr[i3] = -halfX;
      else if (arr[i3] < -halfX) arr[i3] = halfX;
      if (arr[i3 + 1] > halfY) arr[i3 + 1] = -halfY;
      if (arr[i3 + 2] > maxZ) arr[i3 + 2] = minZ;
      else if (arr[i3 + 2] < minZ) arr[i3 + 2] = maxZ;
    }
    posAttr.needsUpdate = true;

    pts.rotation.y = t * 0.042;
    pts.rotation.x = Math.sin(t * 0.12) * 0.04;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={size}
        map={texture}
        vertexColors
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}
