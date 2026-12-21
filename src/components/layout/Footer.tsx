import { Link } from 'react-router-dom';
import { BrandLogo, Text } from '../ui';

const PLATFORM_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/explore', label: 'Explore' },
  { path: '/components', label: 'Components' },
  { path: '/about', label: 'About' },
] as const;

const LEARNING_LINKS = [
  { path: '/3d-lab', label: '3D Lab' },
  { path: '/playground', label: 'Playground' },
  { path: '/learn', label: 'Learn' },
] as const;

/**
 * Responsive Phase 2 footer containing UIverse branding, platform description,
 * verified internal routes only (no fake social links), and copyright notice.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-glass relative z-10 w-full">
      <div className="mx-auto w-full max-w-(--container-wide) px-(--space-container-x) py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-6 lg:col-span-5">
            <Link
              to="/"
              aria-label="UIverse — Return to home page"
              className="inline-flex rounded-md py-0.5 transition-opacity hover:opacity-90"
            >
              <BrandLogo size="md" />
            </Link>

            <Text variant="muted" className="mt-4 max-w-sm text-(--color-text-secondary)">
              An interactive frontend learning and experimentation platform built to help
              developers craft modern, animated, and reusable web interfaces.
            </Text>

            <p className="mt-5 font-mono text-xs tracking-widest text-accent-lavender/85 uppercase">
              Explore → Experiment → Learn → Build
            </p>
          </div>

          {/* Platform navigation column */}
          <nav
            aria-label="Footer platform links"
            className="md:col-span-3 lg:col-span-3 lg:col-start-7"
          >
            <h2 className="type-eyebrow mb-4 text-white/90">Platform</h2>
            <ul className="flex flex-col gap-2.5">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex rounded-sm text-sm text-(--color-text-secondary) transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Learning & exploration column */}
          <nav aria-label="Footer learning links" className="md:col-span-3 lg:col-span-3">
            <h2 className="type-eyebrow mb-4 text-white/90">Explore &amp; Learn</h2>
            <ul className="flex flex-col gap-2.5">
              {LEARNING_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex rounded-sm text-sm text-(--color-text-secondary) transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          aria-hidden="true"
          className="my-8 h-px w-full bg-linear-to-r from-transparent via-white/12 to-transparent"
        />

        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <p className="text-xs text-(--color-text-muted)">
            © {currentYear} UIverse. Where Interfaces Come Alive.
          </p>
          <p className="font-mono text-xs text-(--color-text-muted)">
            Free &amp; open-source frontend stack
          </p>
        </div>
      </div>
    </footer>
  );
}
