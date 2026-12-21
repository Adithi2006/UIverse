import { CrystalShard, HologramRing } from './FloatingGeometry';
import { ParticleSystem } from './ParticleSystem';

/**
 * ABOUT: Floating iridescent crystal structures, glowing geometric rings,
 * and gentle particles with calm cinematic lighting.
 */
export function AboutScene({ reduced, isCompact }: { reduced: boolean; isCompact: boolean }) {
  return (
    <group>
      <ParticleSystem count={isCompact ? 100 : 210} size={0.12} opacity={0.58} reduced={reduced} />

      <CrystalShard
        position={[-4.2, 1.2, -3.2]}
        scale={[1.15, 1.75, 1.0]}
        color="#7c3aed"
        edgeColor="#ddd6fe"
        phase={0}
        reduced={reduced}
      />
      <CrystalShard
        position={[4.4, -0.6, -2.9]}
        scale={[1.05, 1.55, 0.95]}
        color="#3b82f6"
        edgeColor="#bae6fd"
        phase={2.0}
        reduced={reduced}
      />
      <CrystalShard
        position={[2.8, 2.2, -4.6]}
        scale={[0.62, 0.95, 0.55]}
        color="#a855f7"
        edgeColor="#f6b392"
        phase={3.8}
        reduced={reduced}
      />
      <HologramRing
        position={[0, 0, -5.8]}
        radius={3.8}
        color="#c4b5fd"
        opacity={0.2}
        reduced={reduced}
      />
      <HologramRing
        position={[0, 0, -6.2]}
        rotation={[Math.PI / 3, 0.5, 0]}
        radius={4.5}
        color="#38bdf8"
        opacity={0.16}
        rotSpeed={[0.015, -0.03, 0.08]}
        reduced={reduced}
      />
    </group>
  );
}
