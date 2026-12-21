import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Badge, buttonStyles, Heading, Text } from '../ui';

const easeSmooth: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Full-viewport cinematic hero anchored over the floating crystal environment.
 * Asymmetrical left-aligned editorial layout matches the visual reference while
 * giving the iridescent crystals full breathing room on the right.
 */
export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const itemProps = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: easeSmooth },
        };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-var(--space-navbar-h))] w-full items-center py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-(--container-wide) items-center justify-between gap-12 px-(--space-container-x)">
        {/* Left editorial content block */}
        <div
          data-hero-content
          className="relative z-10 w-full max-w-2xl rounded-(--radius-xl) border border-white/10 bg-[#05050a]/55 px-6 py-10 text-center backdrop-blur-md sm:px-10 sm:py-12 lg:max-w-xl lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:text-left lg:backdrop-blur-none"
        >
          <motion.div
            {...itemProps(0.05)}
            className="mb-7 flex justify-center lg:justify-start"
          >
            <Badge
              variant="lavender"
              icon={<Sparkles className="h-3.5 w-3.5" />}
            >
              Interactive Frontend Platform
            </Badge>
          </motion.div>

          <motion.div {...itemProps(0.14)}>
            <Heading
              as="h1"
              size="display"
              gradient
              id="hero-heading"
              className="uiverse-title-glow"
            >
              Where Interfaces
              <br />
              Come Alive.
            </Heading>
          </motion.div>

          <motion.div {...itemProps(0.24)}>
            <Text
              variant="lead"
              className="mx-auto mt-6 max-w-lg text-(--color-text-secondary) lg:mx-0"
            >
              Explore extraordinary UI experiences, experiment with creative interactions,
              and discover the art of modern interface design.
            </Text>
          </motion.div>

          <motion.div
            {...itemProps(0.34)}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
          >
            <Link
              to="/explore"
              className={buttonStyles({ variant: 'primary', size: 'lg' })}
            >
              <span>Explore Experiences</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/playground"
              className={buttonStyles({ variant: 'secondary', size: 'lg' })}
            >
              Enter Playground
            </Link>
          </motion.div>

          <motion.div
            {...itemProps(0.44)}
            className="mt-12 hidden items-center gap-4 text-xs tracking-widest text-(--color-text-muted) uppercase lg:flex"
          >
            <span className="h-px w-10 bg-linear-to-r from-accent-lavender/60 to-transparent" />
            <span className="font-mono">Explore · Experiment · Learn · Build</span>
          </motion.div>
        </div>

        {/* Desktop vertical scroll indicator rail (inspired by reference image) */}
        <motion.div
          aria-hidden="true"
          {...itemProps(0.55)}
          className="hidden flex-col items-center gap-4 self-end pb-2 lg:flex"
        >
          <span className="font-mono text-[0.65rem] tracking-[0.28em] text-(--color-text-muted) uppercase [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="relative h-28 w-px overflow-hidden bg-white/14">
            <span className="anim-scroll-pulse absolute inset-x-0 top-0 h-10 bg-linear-to-b from-transparent via-accent-lavender to-transparent" />
          </span>
          <span className="font-mono text-[0.65rem] tracking-widest text-accent-lavender/80">
            01
          </span>
        </motion.div>
      </div>
    </section>
  );
}
