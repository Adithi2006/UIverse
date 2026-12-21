import { useEffect, useId, useRef, useState } from 'react';
import { Menu, Settings2, X } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { APP_ROUTES } from '../../data/routes';
import { cn } from '../../utils/cn';
import { PreferencesModal } from '../common/PreferencesModal';
import { BrandLogo, Button } from '../ui';

/**
 * Responsive Phase 2 navigation bar with glass backdrop, active route indicator,
 * keyboard-friendly focus states, and accessible mobile menu drawer.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const { pathname } = useLocation();
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Allow Escape key to dismiss the mobile menu and return focus to toggle
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="nav-glass sticky top-0 z-30 w-full">
      <div className="mx-auto flex h-(--space-navbar-h) w-full max-w-(--container-wide) items-center justify-between gap-4 px-(--space-container-x)">
        <NavLink
          to="/"
          aria-label="UIverse — Go to home page"
          className="rounded-md py-1 transition-opacity hover:opacity-90"
        >
          <BrandLogo size="md" />
        </NavLink>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {APP_ROUTES.map((route) => (
            <NavLink
              key={route.path}
              to={route.path}
              end={route.path === '/'}
              className={({ isActive }) =>
                cn(
                  'relative rounded-(--radius-pill) px-3.5 py-2 text-sm font-medium tracking-wide transition-all duration-200 motion-reduce:transition-none',
                  isActive
                    ? 'bg-accent-purple/14 text-white shadow-[0_0_24px_-8px_rgba(139,92,246,0.65)] ring-1 ring-accent-lavender/35'
                    : 'text-(--color-text-secondary) hover:bg-white/6 hover:text-white'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span>{route.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute inset-x-3 -bottom-px h-px bg-linear-to-r from-transparent via-accent-lavender to-transparent transition-opacity duration-200',
                      isActive ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions (Preferences + Mobile toggle) */}
        <div className="flex items-center gap-2">
          <Button
            variant="icon"
            size="sm"
            aria-label="Open preferences"
            onClick={() => setPrefsOpen(true)}
            className="h-9 w-9"
          >
            <Settings2 className="h-4 w-4" aria-hidden="true" />
          </Button>

          {/* Mobile / tablet menu toggle */}
          <Button
            ref={toggleRef}
            variant="icon"
            size="sm"
            className="lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {/* Collapsible mobile navigation panel */}
      {mobileOpen && (
        <nav
          id={menuId}
          aria-label="Mobile navigation"
          className="anim-panel-in border-t border-white/8 bg-[#05050a]/92 px-(--space-container-x) pt-3 pb-5 backdrop-blur-xl lg:hidden"
        >
          <ul className="mx-auto flex max-w-(--container-max) flex-col gap-1.5">
            {APP_ROUTES.map((route) => (
              <li key={route.path}>
                <NavLink
                  to={route.path}
                  end={route.path === '/'}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium tracking-wide transition-colors duration-150',
                      isActive
                        ? 'bg-accent-purple/16 text-white ring-1 ring-accent-lavender/35'
                        : 'text-(--color-text-secondary) hover:bg-white/6 hover:text-white'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{route.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-accent-lavender shadow-[0_0_10px_#c4b5fd]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <PreferencesModal open={prefsOpen} onClose={() => setPrefsOpen(false)} />
    </header>
  );
}
