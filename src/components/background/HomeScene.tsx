import {
  CrystalShard,
  GlassCube,
  GlassFrame,
  PerspectiveGrid,
} from './FloatingGeometry';
import { ParticleSystem } from './ParticleSystem';

interface SceneProps {
  reduced: boolean;
  isCompact: boolean;
}

/**
 * HOME: Identical visual appearance, colors, brightness, and geometry —
 * upgraded with medium-speed independent X/Y/Z rotation, true Z-depth drift,
 * subtle scale breathing, depth-weighted mouse parallax, and multi-speed particles.
 */
export function HomeScene({ reduced, isCompact }: SceneProps) {
  return (
    <group>
      <PerspectiveGrid y={-3.5} opacity={0.22} ceiling />
      <ParticleSystem
        count={isCompact ? 150 : 320}
        size={0.14}
        opacity={0.72}
        speed={1.35}
        multiLayer
        reduced={reduced}
      />

      {/* Dominant upper-right luminous rounded glass frame (mid-depth) */}
      <GlassFrame
        position={[3.2, 1.15, -2.4]}
        rotation={[0.08, -0.42, 0.04]}
        width={3.1}
        height={3.1}
        thickness={0.22}
        radius={0.44}
        color="#ddd6fe"
        emissive="#a855f7"
        emissiveIntensity={0.95}
        opacity={0.78}
        floatSpeed={0.82}
        floatAmp={0.28}
        driftAmpX={0.2}
        driftAmpZ={0.55}
        scalePulse={0.045}
        parallaxFactor={0.52}
        rotSpeed={[0.12, 0.2, 0.09]}
        phase={0}
        reduced={reduced}
      />

      {/* Lower-left architectural blue-accented glass frame (mid-far depth) */}
      <GlassFrame
        position={[-4.2, -1.55, -2.8]}
        rotation={[-0.06, 0.48, -0.02]}
        width={2.65}
        height={2.85}
        thickness={0.19}
        radius={0.42}
        color="#93c5fd"
        emissive="#6366f1"
        emissiveIntensity={0.82}
        opacity={0.68}
        floatSpeed={0.68}
        floatAmp={0.24}
        driftAmpX={0.18}
        driftAmpZ={0.48}
        scalePulse={0.038}
        parallaxFactor={0.4}
        rotSpeed={[0.1, 0.16, 0.08]}
        phase={1.8}
        reduced={reduced}
      />

      {/* Lower-right smaller glowing frame (farther depth) */}
      <GlassFrame
        position={[4.8, -1.85, -3.5]}
        rotation={[0.05, -0.58, 0.0]}
        width={1.75}
        height={1.75}
        thickness={0.18}
        radius={0.5}
        color="#7dd3fc"
        emissive="#3b82f6"
        emissiveIntensity={0.88}
        opacity={0.66}
        floatSpeed={0.94}
        floatAmp={0.3}
        driftAmpX={0.22}
        driftAmpZ={0.42}
        scalePulse={0.05}
        parallaxFactor={0.28}
        rotSpeed={[0.14, -0.18, 0.1]}
        phase={3.1}
        reduced={reduced}
      />

      {/* Central translucent floating glass cube (near-mid depth) */}
      <GlassCube
        position={[1.35, -0.45, -1.8]}
        rotation={[0.25, 0.55, 0.08]}
        size={[1.65, 1.65, 1.65]}
        edgeColor="#c4b5fd"
        edgeOpacity={0.56}
        fillOpacity={0.13}
        floatSpeed={0.78}
        floatAmp={0.3}
        driftAmpX={0.22}
        driftAmpZ={0.62}
        scalePulse={0.05}
        parallaxFactor={0.68}
        rotSpeed={[0.18, 0.28, 0.14]}
        phase={0.8}
        reduced={reduced}
      />

      {/* Smaller floating upper-center glass cube (deeper depth) */}
      <GlassCube
        position={[-0.75, 1.65, -3.6]}
        rotation={[0.18, -0.45, 0.12]}
        size={[1.1, 1.1, 1.1]}
        edgeColor="#7dd3fc"
        edgeOpacity={0.48}
        fillOpacity={0.11}
        floatSpeed={0.88}
        floatAmp={0.28}
        driftAmpX={0.26}
        driftAmpZ={0.5}
        scalePulse={0.045}
        parallaxFactor={0.32}
        rotSpeed={[-0.16, 0.24, 0.12]}
        phase={2.4}
        reduced={reduced}
      />

      {/* Distant lower-mid glowing frame (deepest layer — subtle parallax) */}
      {!isCompact && (
        <GlassFrame
          position={[0.6, -2.05, -4.6]}
          rotation={[0.04, 0.16, 0]}
          width={1.6}
          height={1.6}
          thickness={0.14}
          radius={0.28}
          color="#c4b5fd"
          emissive="#7c3aed"
          emissiveIntensity={0.72}
          opacity={0.58}
          floatSpeed={0.62}
          floatAmp={0.2}
          driftAmpX={0.16}
          driftAmpZ={0.38}
          scalePulse={0.03}
          parallaxFactor={0.18}
          rotSpeed={[0.09, -0.14, 0.06]}
          phase={4.2}
          reduced={reduced}
        />
      )}

      {/* Nearest foreground crystal shard (strongest parallax & depth drift) */}
      <CrystalShard
        position={[2.15, 0.1, -0.9]}
        scale={[0.52, 0.85, 0.48]}
        color="#6366f1"
        edgeColor="#ddd6fe"
        floatSpeed={0.96}
        floatAmp={0.32}
        driftAmpX={0.18}
        driftAmpZ={0.5}
        scalePulse={0.055}
        parallaxFactor={0.92}
        rotSpeed={[0.2, 0.34, 0.16]}
        phase={1.1}
        reduced={reduced}
      />
    </group>
  );
}
