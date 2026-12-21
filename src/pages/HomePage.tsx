import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useOutletContext } from 'react-router-dom';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { FeaturedExperiencesSection } from '../components/home/FeaturedExperiencesSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { HeroSection } from '../components/home/HeroSection';
import { IntroSection } from '../components/home/IntroSection';
import { LearnSection } from '../components/home/LearnSection';
import { PlaygroundPreviewSection } from '../components/home/PlaygroundPreviewSection';
import type { LayoutOutletContext } from '../components/layout/RootLayout';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * UIverse Phase 3 immersive animated homepage.
 * Combines the floating crystal environment with GSAP ScrollTrigger choreography
 * while respecting prefers-reduced-motion cleanly.
 */
export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const outletContext = useOutletContext<LayoutOutletContext | undefined>();
  const scrollProgressRef = outletContext?.scrollProgressRef;

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    if (prefersReduced) {
      if (scrollProgressRef) scrollProgressRef.current = 0;
      return;
    }

    const ctx = gsap.context(() => {
      // 1. Feed continuous scroll progress (0 → 1) to the 3D crystal scene & ambient wash
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          if (scrollProgressRef) {
            scrollProgressRef.current = self.progress;
          }
          if (ambientRef.current) {
            ambientRef.current.style.opacity = (self.progress * 0.72).toFixed(3);
          }
        },
      });

      // 2. Subtle hero editorial parallax/fade on scroll down
      const heroContent = root.querySelector('[data-hero-content]');
      if (heroContent) {
        gsap.to(heroContent, {
          y: -48,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: heroContent,
            start: 'top 15%',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      // 3. Individual section heading/block reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // 4. Staggered card grid reveals
      gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-stagger-item]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => {
      if (scrollProgressRef) scrollProgressRef.current = 0;
      ctx.revert();
    };
  }, [prefersReduced, scrollProgressRef]);

  return (
    <div ref={pageRef} className="relative w-full">
      {/* Gradual scroll-driven atmospheric darkness/blue shift so scrolled sections stay razor-sharp */}
      <div
        ref={ambientRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-1 bg-[linear-gradient(180deg,rgba(5,5,10,0.45)_0%,rgba(8,13,34,0.86)_55%,rgba(5,5,10,0.92)_100%)] opacity-0"
      />

      <HeroSection />
      <IntroSection />
      <FeaturedExperiencesSection />
      <CategoriesSection />
      <PlaygroundPreviewSection />
      <LearnSection />
      <FinalCtaSection />
    </div>
  );
}
