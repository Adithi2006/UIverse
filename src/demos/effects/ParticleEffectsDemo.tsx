import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DemoSegmented, DemoShell, DemoSlider, DemoSwatches } from '../DemoControls';

const BG_THEMES = [
  { value: 'obsidian', label: 'Deep Obsidian', color: '#05050a', colors: ['#c4b5fd', '#8b5cf6', '#38bdf8', '#f6b392'] },
  { value: 'midnight', label: 'Midnight Navy', color: '#08122b', colors: ['#7dd3fc', '#38bdf8', '#818cf8', '#f8fafc'] },
  { value: 'violet', label: 'Cosmic Violet', color: '#140826', colors: ['#f5d0fe', '#a855f7', '#fb923c', '#38bdf8'] },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

const INITIAL = {
  density: 65,
  speed: 1.0,
  interaction: 'repel' as 'attract' | 'repel',
  bgId: 'obsidian',
};

export function ParticleEffectsDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const [density, setDensity] = useState(INITIAL.density);
  const [speed, setSpeed] = useState(INITIAL.speed);
  const [interaction, setInteraction] = useState<'attract' | 'repel'>(INITIAL.interaction);
  const [bgId, setBgId] = useState(INITIAL.bgId);
  const [burstKey, setBurstKey] = useState(0);
  const reduced = useReducedMotion();

  const theme = BG_THEMES.find((t) => t.value === bgId) ?? BG_THEMES[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(200, Math.floor(rect.width));
      height = Math.max(200, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const particles: Particle[] = Array.from({ length: density }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
      r: 1.6 + Math.random() * 2.8,
      color: theme.colors[Math.floor(Math.random() * theme.colors.length)],
    }));

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      for (const p of particles) {
        if (!reduced) {
          if (ptr.active) {
            const dx = ptr.x - p.x;
            const dy = ptr.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 4 && dist < 130) {
              const force = ((130 - dist) / 130) * 0.16 * (interaction === 'attract' ? 1 : -1);
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.vx *= 0.99;
          p.vy *= 0.99;
          p.x += p.vx * speed;
          p.y += p.vy * speed;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
          p.x = Math.max(0, Math.min(width, p.x));
          p.y = Math.max(0, Math.min(height, p.y));
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 12;
        ctx.fill();
      }

      // Connect nearby particles with delicate constellation lines
      ctx.shadowBlur = 0;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (d < 86) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(196, 181, 253, ${(1 - d / 86) * 0.24})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [density, speed, interaction, theme.colors, reduced, burstKey]);

  const handleReset = () => {
    setDensity(INITIAL.density);
    setSpeed(INITIAL.speed);
    setInteraction(INITIAL.interaction);
    setBgId(INITIAL.bgId);
    setBurstKey((k) => k + 1);
  };

  return (
    <DemoShell
      title="Interactive Particle Field"
      subtitle="Move your pointer across the canvas to attract or repel particles, tune density, speed, or hit Replay."
      onReset={handleReset}
      onReplay={() => setBurstKey((k) => k + 1)}
      stageClassName="p-0 sm:p-0"
      stage={
        <div
          className="relative h-96 w-full overflow-hidden transition-colors duration-300"
          style={{ backgroundColor: theme.color }}
        >
          <canvas
            ref={canvasRef}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              pointerRef.current = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
            }}
            onPointerLeave={() => {
              pointerRef.current.active = false;
            }}
            className="h-full w-full touch-none"
          />
          <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[0.68rem] text-(--color-text-muted)">
            {density} particles · Mode: {interaction} · HTML5 Canvas 2D
          </span>
        </div>
      }
      controls={
        <>
          <DemoSlider
            id="part-density"
            label="Particle Density"
            value={density}
            min={18}
            max={120}
            onChange={setDensity}
          />
          <DemoSlider
            id="part-speed"
            label="Movement Speed"
            value={speed}
            min={0.2}
            max={2.6}
            step={0.1}
            unit="x"
            onChange={setSpeed}
          />
          <DemoSegmented
            label="Pointer Force"
            value={interaction}
            onChange={setInteraction}
            options={[
              { value: 'repel', label: 'Repel' },
              { value: 'attract', label: 'Attract' },
            ]}
          />
          <DemoSwatches
            label="Background Mood"
            options={BG_THEMES}
            value={bgId}
            onChange={setBgId}
          />
        </>
      }
    />
  );
}
