import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { TutorialEntry } from '../../data/tutorials';
import { Badge, buttonStyles, Card, CardDescription, CardTitle } from '../ui';

interface TutorialCardProps {
  tutorial: TutorialEntry;
  featured?: boolean;
}

export function TutorialCard({ tutorial, featured = false }: TutorialCardProps) {
  return (
    <Card
      variant={featured ? 'feature' : 'interactive'}
      padding="md"
      className="group flex h-full flex-col"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[0.68rem] tracking-wider text-accent-lavender/85 uppercase">
          {tutorial.group}
        </span>
        <Badge variant={tutorial.difficultyVariant}>{tutorial.difficulty}</Badge>
      </div>

      <Link
        to={`/learn/${tutorial.slug}`}
        className="mt-3 rounded-sm focus-visible:outline-none"
      >
        <CardTitle className="text-lg transition-colors group-hover:text-accent-lavender sm:text-xl">
          {tutorial.name}
        </CardTitle>
      </Link>

      <CardDescription className="mt-2 flex-1 text-xs leading-relaxed sm:text-sm">
        {tutorial.summary}
      </CardDescription>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {tutorial.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/4 px-2.5 py-0.5 font-mono text-[0.68rem] text-(--color-text-secondary)"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/8 pt-4">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-(--color-text-muted)">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {tutorial.readTime}
        </span>

        <Link
          to={`/learn/${tutorial.slug}`}
          className={buttonStyles({ variant: 'secondary', size: 'sm' })}
        >
          <span>Read Guide</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
