import { FloatingSphere, LuminousRibbon } from './FloatingGeometry';
import { ParticleSystem } from './ParticleSystem';

/**
 * PLAYGROUND: Flowing liquid-glass-inspired ribbons, translucent floating spheres,
 * and smooth luminous trails.
 */
export function PlaygroundScene({ reduced, isCompact }: { reduced: boolean; isCompact: boolean }) {
  return (
    <group>
      <ParticleSystem
        count={isCompact ? 110 : 220}
        size={0.12}
        opacity={0.52}
        palette={['#38bdf8', '#a855f7', '#c4b5fd', '#818cf8']}
        reduced={reduced}
      />

      <LuminousRibbon
        points={[
          [-8, -1.2, -5.5],
          [-4, 1.4, -4.2],
          [0, -0.6, -4.8],
          [4, 1.6, -4.0],
          [8, -0.8, -5.2],
        ]}
        color="#a78bfa"
        emissive="#7c3aed"
        opacity={0.46}
        phase={0}
        reduced={reduced}
      />
      <LuminousRibbon
        points={[
          [-8, 1.4, -6.0],
          [-3.5, -1.1, -4.6],
          [1, 0.9, -5.4],
          [5, -1.4, -4.4],
          [8.5, 0.8, -5.8],
        ]}
        color="#7dd3fc"
        emissive="#2563eb"
        opacity={0.4}
        phase={2.2}
        reduced={reduced}
      />

      <FloatingSphere
        position={[-4.2, 1.6, -3.6]}
        radius={0.85}
        color="#6366f1"
        emissive="#a855f7"
        opacity={0.28}
        phase={0.6}
        reduced={reduced}
      />
      <FloatingSphere
        position={[4.6, -1.2, -3.4]}
        radius={1.05}
        color="#2563eb"
        emissive="#38bdf8"
        opacity={0.26}
        phase={1.9}
        reduced={reduced}
      />
    </group>
  );
}
