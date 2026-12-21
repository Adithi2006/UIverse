import { EXPLORE_CATEGORIES, type ExploreCategory } from './categories';
import { TUTORIALS_PART_B } from './tutorialsAdvancedLayout';
import { TUTORIALS_PART_A, type TutorialContent } from './tutorialsVisualMotion';

export type TutorialEntry = ExploreCategory & TutorialContent;

const ALL_CONTENT = {
  ...TUTORIALS_PART_A,
  ...TUTORIALS_PART_B,
};

/**
 * Single merged list of all 16 structured UIverse tutorials guaranteed to stay
 * aligned with `EXPLORE_CATEGORIES` metadata, groups, slugs, and related links.
 */
export const TUTORIALS: TutorialEntry[] = EXPLORE_CATEGORIES.map((category) => {
  const content = ALL_CONTENT[category.slug];
  if (!content) {
    throw new Error(`Missing tutorial content for category: ${category.slug}`);
  }
  return { ...category, ...content };
});

export function getTutorialBySlug(slug: string | undefined): TutorialEntry | undefined {
  return TUTORIALS.find((t) => t.slug === slug);
}

export function getAdjacentTutorials(slug: string): {
  prev: TutorialEntry | undefined;
  next: TutorialEntry | undefined;
} {
  const idx = TUTORIALS.findIndex((t) => t.slug === slug);
  if (idx === -1) return { prev: undefined, next: undefined };
  return {
    prev: idx > 0 ? TUTORIALS[idx - 1] : undefined,
    next: idx < TUTORIALS.length - 1 ? TUTORIALS[idx + 1] : undefined,
  };
}

export function getRelatedTutorials(tutorial: TutorialEntry): TutorialEntry[] {
  return tutorial.relatedSlugs
    .map((slug) => TUTORIALS.find((t) => t.slug === slug))
    .filter((item): item is TutorialEntry => Boolean(item));
}
