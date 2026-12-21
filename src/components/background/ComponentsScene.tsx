import { GlassCube, GlassFrame, PerspectiveGrid } from './FloatingGeometry';
import { ParticleSystem } from './ParticleSystem';

/**
 * COMPONENTS: Floating transparent glass cubes and glowing architectural frames
 * arranged symmetrically to mirror modular UI component geometry.
 */
export function ComponentsScene({ reduced, isCompact }: { reduced: boolean; isCompact: boolean }) {
  return (
    <group>
      <PerspectiveGrid y={-3.9} opacity={0.14} />
      <ParticleSystem count={isCompact ? 90 : 180} size={0.11} opacity={0.5} reduced={reduced} />

      <GlassCube
        position={[-4.6, 1.5, -3.6]}
        rotation={[0.25, 0.35, 0]}
        size={[1.4, 1.4, 1.4]}
        edgeColor="#c4b5fd"
        edgeOpacity={0.5}
        phase={0.2}
        reduced={reduced}
      />
      <GlassCube
        position={[4.5, 1.2, -3.4]}
        rotation={[-0.2, 0.55, 0.1]}
        size={[1.6, 1.2, 1.2]}
        edgeColor="#7dd3fc"
        edgeOpacity={0.48}
        phase={1.4}
        reduced={reduced}
      />
      <GlassFrame
        position={[-3.8, -1.8, -4.4]}
        rotation={[0.06, 0.3, 0]}
        width={2.2}
        height={1.6}
        emissive="#3b82f6"
        emissiveIntensity={0.68}
        opacity={0.5}
        phase={2.5}
        reduced={reduced}
      />
      <GlassFrame
        position={[4.2, -1.7, -4.2]}
        rotation={[-0.06, -0.32, 0]}
        width={2.0}
        height={2.0}
        emissive="#8b5cf6"
        emissiveIntensity={0.72}
        opacity={0.52}
        phase={3.8}
        reduced={reduced}
      />
    </group>
  );
}
