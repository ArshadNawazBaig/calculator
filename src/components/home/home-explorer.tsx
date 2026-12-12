'use client';
import { useState, type ReactNode } from 'react';
import { useHydrated } from '@/lib/use-hydrated';
import { SearchHero } from '@/components/content/search-hero';
import Link from '@/components/document-link';
import { categorySlug } from '@/lib/catalog-paths';
import type { HomeFeaturedTool } from '@/lib/home-featured';
import { categoryHref, site, type BrowseCategoryId, type ToolCategoryId } from '@/lib/site';
import { petDirectory } from '@/lib/pet-tools';
import { homeFilters, spotlights, type HomeCategory } from '@/lib/home-content';
import { FeaturedToolGrid, SpotlightPanel } from './featured-tools';
import { SectionHeading } from './section-heading';
import { CategoryOption, CategoryOptions } from '@/components/ui/category-options';
import styles from './home.module.css';

const collectionLabels: Partial<Record<HomeCategory, string>> = {
  time: 'Explore time tools',
  'spin-wheels': 'Explore spin wheels',
  pets: 'Explore pet care',
};

function FeaturedFilters({
  category,
  tools,
  total,
  onSelect,
}: {
  category: HomeCategory;
  tools: Record<BrowseCategoryId, HomeFeaturedTool[]>;
  total: number;
  onSelect: (value: HomeCategory) => void;
}) {
  const hydrated = useHydrated();
  return (
    <div className={styles.filters} role="group" aria-label="Filter featured calculators">
      <CategoryOptions>
        {homeFilters.map(({id, label}) => (
          <CategoryOption
            key={id}
            icon={id}
            label={label}
            count={id === 'all' ? total : tools[id].length}
            disabled={!hydrated}
            pressed={category === id}
            controls="featured-calculators"
            onSelect={() => onSelect(id)}
          />
        ))}
      </CategoryOptions>
    </div>
  );
}

export function HomeExplorer({
  tools,
  children,
}: {
  tools: Record<ToolCategoryId, HomeFeaturedTool[]>;
  children: ReactNode;
}) {
  const [category, setCategory] = useState<HomeCategory>('all');
  // Count each catalog entry once, even when it has its own shortcut.
  const total = Object.values(tools).reduce((sum, group) => sum + group.length, 0);
  const collections = {
    ...tools,
    pets: tools.everyday.filter(tool => tool.subcategory === petDirectory.name),
  };
  const collectionHref =
    category === 'all' ? '/calculators' : categoryHref(category);
  const collectionLabel = collectionLabels[category] ?? 'View all calculators';
  const groups = homeFilters.filter(
    (filter): filter is { id: BrowseCategoryId; label: string } =>
      filter.id !== 'all' && (category === 'all' ? filter.id !== 'pets' : filter.id === category),
  );
  return (
    <>
      <SearchHero
        id="home-title"
        eyebrow={site.websiteName}
        title="Find your answer."
        highlight="answer."
        description="Free calculators for life’s big and small decisions. From your next home to your everyday numbers."
        category={category === 'all' ? undefined : category}
      />
      <section
        className={`container ${styles.section}`}
        aria-labelledby="featured-title"
      >
        <SectionHeading
          id="featured-title"
          eyebrow="Your everyday toolkit"
          title="Start with a calculator."
          link={{ href: collectionHref, label: collectionLabel }}
        />
        <FeaturedFilters category={category} tools={collections} total={total} onSelect={setCategory} />
        <div
          id="featured-calculators"
          className={styles.featuredLayout}
          aria-label="Featured tools"
        >
          <div className={styles.featuredGroups}>
            {groups.map((group) => {
              const groupTools = collections[group.id];
              const subcategories = [
                ...new Set(groupTools.map((tool) => tool.subcategory)),
              ];
              return (
                <section
                  key={group.id}
                  data-featured-group={group.id}
                  aria-label={group.label}
                >
                  <div className={styles.featuredSubgroups}>
                    {subcategories.map((subcategory) => {
                      const subgroupId = [
                        'featured',
                        'subgroup',
                        group.id,
                        categorySlug(subcategory),
                      ].join('-');
                      const subgroupHref =
                        group.id === 'spin-wheels' || group.id === 'time' || group.id === 'pets'
                          ? categoryHref(group.id)
                          : `/calculators/${group.id}/${categorySlug(subcategory)}`;
                      return (
                        <section
                          key={subcategory}
                          data-featured-subcategory={subcategory}
                          aria-labelledby={subgroupId}
                        >
                          <h3
                            id={subgroupId}
                            className={styles.featuredSubheading}
                          >
                            <Link href={subgroupHref}>{subcategory}</Link>
                          </h3>
                          <FeaturedToolGrid
                            tools={groupTools.filter(
                              (tool) => tool.subcategory === subcategory,
                            )}
                          />
                        </section>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
          <SpotlightPanel
            spotlight={spotlights[category === 'all' ? 'finance' : category]}
          />
        </div>
      </section>
      <div className="container">{children}</div>
    </>
  );
}
