import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, buttonStyles, Card, Heading, Text } from '../components/ui';
import type { AppRoute } from '../types/navigation';

interface PlaceholderPageProps {
  route: AppRoute;
  isNotFound?: boolean;
}

/**
 * Minimal route placeholder using the Phase 2 Card, Badge, Typography, and
 * Button design system until each dedicated page is implemented.
 */
export function PlaceholderPage({ route, isNotFound = false }: PlaceholderPageProps) {
  return (
    <Card
      variant="glass"
      padding="lg"
      role="region"
      aria-labelledby="placeholder-heading"
      className="w-full max-w-xl text-center"
    >
      <div className="flex justify-center">
        <Badge variant="blue" className="font-mono">
          {isNotFound ? '404' : route.path}
        </Badge>
      </div>

      <Heading as="h1" size="h2" id="placeholder-heading" className="mt-5">
        {route.label}
      </Heading>

      <Text variant="body" className="mt-3 text-sm sm:text-base">
        {route.description}
      </Text>

      <Text variant="mono" className="mt-2">
        {isNotFound
          ? 'Please return to the home screen.'
          : `Route prepared · Scheduled for ${route.phaseHint.toLowerCase()}.`}
      </Text>

      <div className="mt-8 flex justify-center">
        <Link to="/" className={buttonStyles({ variant: 'secondary', size: 'md' })}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </Card>
  );
}
