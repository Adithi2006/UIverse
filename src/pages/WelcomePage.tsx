import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, buttonStyles, Heading, Text } from '../components/ui';

/**
 * Temporary welcome screen styled with the Phase 2 design system over the
 * preserved Phase 1 floating crystal backdrop. The full homepage will be built in Phase 3.
 */
export function WelcomePage() {
  return (
    <section
      aria-labelledby="welcome-heading"
      className="relative w-full max-w-xl rounded-(--radius-xl) border border-white/10 bg-[#05050a]/55 px-7 py-11 text-center backdrop-blur-md sm:px-10 sm:py-14 lg:max-w-lg lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:text-left lg:backdrop-blur-none"
    >
      <div className="mb-7 flex justify-center lg:justify-start">
        <Badge
          variant="success"
          icon={<CheckCircle2 className="h-3.5 w-3.5" />}
        >
          Phase 2 Design System
        </Badge>
      </div>

      <Heading
        as="h1"
        size="display"
        gradient
        id="welcome-heading"
        className="uiverse-title-glow"
      >
        UIverse
      </Heading>

      <Text variant="lead" className="mt-5 font-medium tracking-wide text-white/95">
        Where Interfaces Come Alive.
      </Text>

      <div
        aria-hidden="true"
        className="mx-auto my-7 h-px w-20 bg-linear-to-r from-(--color-accent-peach)/55 via-accent-violet/45 to-transparent lg:mx-0 lg:w-28"
      />

      <Text variant="body" className="tracking-wide">
        Foundation successfully initialized.
      </Text>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
        <Link
          to="/explore"
          className={buttonStyles({ variant: 'primary', size: 'md' })}
        >
          <span>Explore</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to="/components"
          className={buttonStyles({ variant: 'secondary', size: 'md' })}
        >
          Components
        </Link>
      </div>
    </section>
  );
}
