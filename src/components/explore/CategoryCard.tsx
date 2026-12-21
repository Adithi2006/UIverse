import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ExploreCategory } from '../../data/categories';
import { Badge, buttonStyles, Card, CardDescription, CardTitle } from '../ui';
import { CategoryPreview } from './CategoryPreview';

interface CategoryCardProps {
  category: ExploreCategory;
}

/**
 * Reusable gallery card presenting a unique visual preview, group label,
 * difficulty badge, technology tags, and working detail route link.
 */
export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Card
      variant="interactive"
      padding="sm"
      className="group flex h-full flex-col"
    >
      <Link
        to={`/explore/${category.slug}`}
        aria-label={`Explore ${category.name}`}
        className="block rounded-lg focus-visible:outline-none"
      >
        <CategoryPreview slug={category.slug} size="card" />
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[0.68rem] tracking-wider text-accent-lavender/85 uppercase">
          {category.group}
        </span>
        <Badge variant={category.difficultyVariant}>{category.difficulty}</Badge>
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <Link
          to={`/explore/${category.slug}`}
          className="rounded-sm focus-visible:outline-none"
        >
          <CardTitle className="text-lg transition-colors group-hover:text-accent-lavender">
            {category.name}
          </CardTitle>
        </Link>
        <span className="font-mono text-xs text-(--color-text-muted)">
          {category.number}
        </span>
      </div>

      <CardDescription className="mt-1.5 flex-1 text-xs leading-relaxed sm:text-sm">
        {category.shortDescription}
      </CardDescription>

      {/* Technology tags */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {category.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/4 px-2.5 py-0.5 font-mono text-[0.68rem] text-(--color-text-secondary)"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 border-t border-white/8 pt-3.5">
        <Link
          to={`/explore/${category.slug}`}
          className={buttonStyles({
            variant: 'secondary',
            size: 'sm',
            fullWidth: true,
          })}
        >
          <span>Explore</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
