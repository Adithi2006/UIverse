import { LuminousRibbon } from './FloatingGeometry';
import { ParticleSystem } from './ParticleSystem';

/**
 * LEARN: Calm luminous ribbons and gentle sparse particles keeping brightness
 * subtle for effortless long-form tutorial and code reading.
 */
export function LearnScene({ reduced, isCompact }: { reduced: boolean; isCompact: boolean }) {
  return (
    <group>
      <ParticleSystem
        count={isCompact ? 70 : 140}
        size={0.11}
        opacity={0.44}
        speed={0.6}
        reduced={reduced}
      />

      <LuminousRibbon
        points={[
          [-8.5, -1.8, -6.2],
          [-3.5, 0.4, -5.6],
          [1.5, -1.0, -5.9],
          [6.0, 1.1, -5.4],
          [9.0, -0.4, -6.4],
        ]}
        color="#c4b5fd"
        emissive="#6d28d9"
        radius={0.045}
        opacity={0.34}
        phase={0.4}
        reduced={reduced}
      />
      <LuminousRibbon
        points={[
          [-8.5, 1.8, -6.6],
          [-2.8, 0.1, -5.8],
          [2.0, 1.5, -6.1],
          [7.0, -0.5, -5.6],
          [9.2, 0.9, -6.6],
        ]}
        color="#7dd3fc"
        emissive="#2563eb"
        radius={0.04}
        opacity={0.3}
        phase={2.6}
        reduced={reduced}
      />
    </group>
  );
}
