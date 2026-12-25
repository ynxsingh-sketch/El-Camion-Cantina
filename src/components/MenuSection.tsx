import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import {
  MENU_CATEGORIES,
  SAMPLE_MENU_ITEMS,
  type MenuCategory,
} from '../data/cantinaData';
import {
  filterMenuItems,
  formatPrice,
  type DietaryFilter,
  type MenuFilterCategory,
} from '../utils/cantina';

const CATEGORY_TABS: MenuFilterCategory[] = ['All', ...MENU_CATEGORIES];
const DIETARY_FILTERS: DietaryFilter[] = ['All', 'Vegetarian', 'Gluten-Free', 'Spicy'];

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<MenuFilterCategory>('All');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All');

  const filteredItems = useMemo(
    () => filterMenuItems(SAMPLE_MENU_ITEMS, selectedCategory, dietaryFilter),
    [selectedCategory, dietaryFilter],
  );

  const groupedCategories = useMemo(() => {
    const categoriesToShow: MenuCategory[] =
      selectedCategory === 'All' ? MENU_CATEGORIES : [selectedCategory];

    return categoriesToShow
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems, selectedCategory]);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setDietaryFilter('All');
  };

  return (
    <section id="menu" className="bg-[#F2ECE1] py-20 lg:py-28 border-b border-[#1E1D1B]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#1E1D1B]/12">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#B84A2E] mb-3">
              The Menu
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.14] font-semibold text-[#183026] text-balance">
              Illustrative Kitchen &amp; Bar Selections
            </h2>
          </div>

          <div className="flex items-start gap-2.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#1E1D1B]/80 bg-[#FAF7F2] border border-[#1E1D1B]/12 px-4 py-3 rounded-sm">
            <Info className="w-4 h-4 text-[#B84A2E] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Illustrative Sample Menu:</strong> Dishes and prices are representative
              examples for this website concept until verified directly with El Camion Cantina.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_TABS.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B84A2E] ${
                    isActive
                      ? 'bg-[#183026] text-[#FAF7F2]'
                      : 'bg-[#FAF7F2] text-[#1E1D1B]/80 border border-[#1E1D1B]/14 hover:border-[#183026] hover:text-[#183026]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Dietary filter">
              <span className="text-xs font-medium text-[#5E5952] mr-1">Filter:</span>
              {DIETARY_FILTERS.map((tag) => {
                const isActive = dietaryFilter === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setDietaryFilter(tag)}
                    className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B84A2E] ${
                      isActive
                        ? 'bg-[#B84A2E] text-[#FAF7F2]'
                        : 'text-[#1E1D1B]/75 hover:text-[#1E1D1B] underline-offset-4 hover:underline'
                    }`}
                  >
                    {tag === 'All' ? 'All Dishes' : tag}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#5E5952] tabular-nums" aria-live="polite">
              Showing {filteredItems.length} illustrative{' '}
              {filteredItems.length === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>

        {groupedCategories.length === 0 ? (
          <div className="mt-12 bg-[#FAF7F2] border border-[#1E1D1B]/12 rounded-sm p-10 text-center">
            <p className="font-display text-xl text-[#183026] mb-2">
              No dishes match that combination
            </p>
            <p className="text-sm text-[#5E5952] mb-5">
              Try clearing the dietary filter or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#FAF7F2] bg-[#183026] hover:bg-[#10221B] rounded-sm transition-colors cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {groupedCategories.map(({ category, items }) => (
              <div key={category}>
                <div className="flex items-baseline justify-between border-b border-[#183026]/20 pb-3 mb-6">
                  <h3 className="font-display text-2xl font-semibold text-[#183026]">
                    {category}
                  </h3>
                  <span className="text-xs text-[#5E5952] uppercase tracking-wider">
                    Sample Selection · Illustrative Pricing
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
                  {items.map((item) => {
                    const metaParts = [
                      item.servingNote,
                      ...(item.dietary ?? []),
                    ].filter(Boolean);

                    return (
                      <article
                        key={item.id}
                        className="pb-6 border-b border-[#1E1D1B]/10 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-baseline justify-between gap-4 mb-1.5">
                            <h4 className="font-display text-lg font-medium text-[#1E1D1B]">
                              {item.name}
                            </h4>
                            <span className="text-base font-semibold text-[#183026] tabular-nums shrink-0">
                              {formatPrice(item.price)}
                            </span>
                          </div>

                          <p className="text-sm leading-relaxed text-[#5E5952]">
                            {item.description}
                          </p>
                        </div>

                        {metaParts.length > 0 && (
                          <p className="mt-2.5 text-xs text-[#B84A2E] font-medium tracking-wide">
                            {metaParts.join(' · ')}
                          </p>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
