'use client';
import { useState, type ReactNode } from 'react';
import { useHydrated } from '@/lib/use-hydrated';
import { SearchHero } from '@/components/content/search-hero';
import Link from '@/components/document-link';
import { categorySlug } from '@/lib/catalog-paths';
import type { HomeFeaturedTool } from '@/lib/home-featured';
import { categoryHref, site, type ToolCategoryId } from '@/lib/site';
import { homeFilters, spotlights, type HomeCategory } from '@/lib/home-content';
import { FeaturedToolGrid, SpotlightPanel } from './featured-tools';
import { SectionHeading } from './section-heading';
import styles from './home.module.css';
import tabStyles from '@/components/ui/segmented-tabs.module.css';

function FeaturedFilters({
  category,
  onSelect,
}: {
  category: HomeCategory;
  onSelect: (value: HomeCategory) => void;
}) {
  const hydrated = useHydrated();
  return (
    <div
      className={`${tabStyles.tabs} ${styles.filters}`}
      role="group"
      aria-label="Filter featured calculators"
    >
      {homeFilters.map((filter) => (
        <button
          className={tabStyles.item}
          key={filter.id}
          type="button"
          disabled={!hydrated}
          aria-pressed={category === filter.id}
          aria-controls="featured-calculators"
          onClick={() => onSelect(filter.id)}
        >
          {filter.label}
        </button>
      ))}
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
  const collectionHref =
    category === 'all' ? '/calculators' : categoryHref(category);
  const collectionLabel =
    category === 'time'
      ? 'Explore time tools'
      : category === 'spin-wheels'
        ? 'Explore spin wheels'
        : 'View all calculators';
  const groups = homeFilters.filter(
    (filter): filter is { id: ToolCategoryId; label: string } =>
      filter.id !== 'all' && (category === 'all' || filter.id === category),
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
        onClearCategory={() => setCategory('all')}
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
        <FeaturedFilters category={category} onSelect={setCategory} />
        <div
          id="featured-calculators"
          className={styles.featuredLayout}
          aria-label="Featured tools"
        >
          <div className={styles.featuredGroups}>
            {groups.map((group) => {
              const subcategories = [
                ...new Set(tools[group.id].map((tool) => tool.subcategory)),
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
                        group.id === 'spin-wheels'
                          ? '/spin-wheels'
                          : group.id === 'time'
                            ? '/time'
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
                            tools={tools[group.id].filter(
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
