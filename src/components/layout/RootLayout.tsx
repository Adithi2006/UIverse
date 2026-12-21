import { lazy, Suspense, useRef, type MutableRefObject } from 'react';
import { motion } from 'motion/react';
import { Outlet, useLocation } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';
import { buttonStyles } from '../ui';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

const BackgroundManager = lazy(() =>
  import('../background/BackgroundManager').then((m) => ({ default: m.BackgroundManager }))
);

export interface LayoutOutletContext {
  scrollProgressRef: MutableRefObject<number>;
}

/**
 * Shared application shell with smooth route transitions, isolated stacking
 * context for CrystalBackdrop, accessible skip link, Navbar, and Footer.
 */
export function RootLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isFullWidth =
    isHome ||
    pathname.startsWith('/explore') ||
    pathname.startsWith('/3d-lab') ||
    pathname.startsWith('/playground') ||
    pathname.startsWith('/components') ||
    pathname.startsWith('/learn') ||
    pathname.startsWith('/about');
  const scrollProgressRef = useRef(0);
  const reduced = useReducedMotion();

  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-x-clip">
      <a
        href="#main-content"
        className={buttonStyles({
          variant: 'primary',
          size: 'sm',
          className: 'skip-link',
        })}
      >
        Skip to main content
      </a>

      <Suspense fallback={null}>
        <BackgroundManager scrollProgressRef={scrollProgressRef} />
      </Suspense>

      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className={cn(
          'relative z-10 flex flex-1 flex-col outline-none',
          isFullWidth
            ? 'w-full'
            : 'mx-auto w-full max-w-(--container-max) items-center justify-center px-(--space-container-x) py-14 sm:py-20'
        )}
      >
        <motion.div
          key={pathname}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={cn('flex flex-1 flex-col', isFullWidth ? 'w-full' : 'w-full items-center justify-center')}
        >
          <Outlet context={{ scrollProgressRef } satisfies LayoutOutletContext} />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
