import { FloatingSphere, GlassFrame, HologramRing } from './FloatingGeometry';
import { ParticleSystem } from './ParticleSystem';

/**
 * 3D LAB: All geometry is intentionally pushed deep behind the center so the
 * interactive 3D sculpture inside ThreeDLabPage always commands focus.
 */
export function ThreeDLabScene({ reduced, isCompact }: { reduced: boolean; isCompact: boolean }) {
  return (
    <group>
      <ParticleSystem count={isCompact ? 100 : 200} size={0.12} opacity={0.54} reduced={reduced} />

      <FloatingSphere
        position={[-4.8, 1.8, -5.2]}
        radius={1.15}
        color="#4338ca"
        emissive="#38bdf8"
        opacity={0.28}
        phase={0}
        reduced={reduced}
      />
      <FloatingSphere
        position={[5.0, -1.5, -4.8]}
        radius={0.95}
        color="#6d28d9"
        emissive="#c4b5fd"
        opacity={0.26}
        phase={2.1}
        reduced={reduced}
      />
      <GlassFrame
        position={[5.4, 2.1, -6.2]}
        rotation={[0.08, -0.35, 0.1]}
        width={2.6}
        height={2.6}
        emissive="#3b82f6"
        emissiveIntensity={0.62}
        opacity={0.44}
        phase={1.3}
        reduced={reduced}
      />
      <HologramRing
        position={[-4.6, -2.0, -5.6]}
        radius={2.1}
        color="#a78bfa"
        opacity={0.22}
        reduced={reduced}
      />
    </group>
  );
}
