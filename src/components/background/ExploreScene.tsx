import { CrystalShard, GlassCube, GlassFrame, PerspectiveGrid } from './FloatingGeometry';
import { ParticleSystem } from './ParticleSystem';

export function ExploreScene({ reduced, isCompact }: { reduced: boolean; isCompact: boolean }) {
  return (
    <group>
      <PerspectiveGrid y={-3.8} opacity={0.16} />
      <ParticleSystem count={isCompact ? 120 : 240} size={0.13} opacity={0.6} reduced={reduced} />

      <GlassFrame
        position={[-4.5, 1.4, -3.4]}
        rotation={[0.12, 0.4, -0.05]}
        width={2.5}
        height={2.1}
        emissive="#7c3aed"
        emissiveIntensity={0.72}
        opacity={0.55}
        phase={0.5}
        reduced={reduced}
      />
      <GlassCube
        position={[4.6, 1.2, -3.1]}
        rotation={[0.3, -0.5, 0.1]}
        size={[1.8, 1.4, 1.8]}
        edgeColor="#7dd3fc"
        edgeOpacity={0.44}
        phase={1.7}
        reduced={reduced}
      />
      <GlassCube
        position={[3.4, -2.1, -4.2]}
        rotation={[-0.2, 0.6, 0.05]}
        size={[1.3, 1.3, 1.3]}
        edgeColor="#c4b5fd"
        edgeOpacity={0.4}
        phase={2.9}
        reduced={reduced}
      />
      <CrystalShard
        position={[-3.6, -1.7, -3.2]}
        scale={[0.85, 1.2, 0.8]}
        color="#4f46e5"
        edgeColor="#93c5fd"
        phase={3.6}
        reduced={reduced}
      />
    </group>
  );
}
