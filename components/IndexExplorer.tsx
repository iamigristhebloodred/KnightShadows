'use client';

import { useMemo, useState } from 'react';
import CopyCode from './CopyCode';
import { CheckIcon, ExternalLinkIcon } from './Icons';
import {
  BERU_PACKAGE_CATALOG,
  BERU_PACKAGE_CATEGORIES_ORDER,
  BERU_PACKAGE_MAP,
} from '@/lib/beru-packages';

const CATEGORY_COUNTS: Record<string, number> = Object.fromEntries(
  BERU_PACKAGE_CATEGORIES_ORDER.map((category) => [
    category,
    BERU_PACKAGE_CATALOG.filter((pkg) => pkg.category === category).length,
  ])
);

export default function IndexExplorer() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedPkg, setSelectedPkg] = useState<string>('fmt');

  const categories = ['All', ...BERU_PACKAGE_CATEGORIES_ORDER];
  const selectedMeta = BERU_PACKAGE_MAP[selectedPkg];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base =
      activeCategory === 'All'
        ? BERU_PACKAGE_CATALOG
        : BERU_PACKAGE_CATALOG.filter((pkg) => pkg.category === activeCategory);

    if (!q) return base;
    return base.filter(
      (pkg) =>
        pkg.name.toLowerCase().includes(q) ||
        pkg.summary.toLowerCase().includes(q) ||
        pkg.category.toLowerCase().includes(q)
    );
  }, [query, activeCategory]);

  return (
    <div className="space-y-8">
      {/* Search + Selected Package Action Bar */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-5 sm:p-7 shadow-lg">
        <div className="lg:col-span-6 space-y-2">
          <label htmlFor="pkg-search" className="ks-subtitle">
            Search {BERU_PACKAGE_CATALOG.length} Package Recipes
          </label>
          <input
            id="pkg-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search library or use case (e.g. json, tls, gui, sql)..."
            className="w-full rounded-[8px] border border-[#1c2d3f] bg-[#04070c] px-4 py-3 font-mono text-sm text-white placeholder:text-[#64748b] focus:border-[#38bdf8] focus:outline-none"
          />
          <p className="text-xs text-[#64748b]">
            Filter by library name, category, or what it is used for.
          </p>
        </div>

        <div className="lg:col-span-6 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#38bdf8] uppercase tracking-wider">
                Selected: {selectedPkg}
              </span>
              {selectedMeta && (
                <span className="rounded-[4px] border border-[#1c2d3f] bg-[#132030] px-2 py-0.5 font-mono text-[10px] font-bold text-[#cbd5e1]">
                  {selectedMeta.category}
                </span>
              )}
            </div>
            <a
              href={`https://github.com/KnightShadows/beru_index/tree/main/${selectedPkg}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#38bdf8] hover:underline"
            >
              <span>Inspect recipe on GitHub</span>
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          </div>
          {selectedMeta && (
            <p className="text-xs leading-relaxed text-[#93c5fd]">
              {selectedMeta.summary}
            </p>
          )}
          <CopyCode command={`beru add ${selectedPkg}`} />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const count = cat === 'All' ? BERU_PACKAGE_CATALOG.length : CATEGORY_COUNTS[cat] ?? 0;
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-[6px] border px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#38bdf8] bg-[#38bdf8] text-[#030b14]'
                  : 'border-[#1c2d3f] bg-[#0e1824] text-[#93c5fd] hover:border-[#2d4560] hover:text-white'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#64748b]">
        <span>
          Showing {filtered.length} of {BERU_PACKAGE_CATALOG.length} recipes
        </span>
        <span>Path layout: &lt;package&gt;/&lt;version&gt;/recipe.toml</span>
      </div>

      {/* Package Grid with One-Line Use-Case Descriptions */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => {
            const isSelected = selectedPkg === pkg.name;
            return (
              <button
                key={pkg.name}
                type="button"
                onClick={() => setSelectedPkg(pkg.name)}
                className={`group flex flex-col justify-between gap-2.5 rounded-[12px] border p-4 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#38bdf8] bg-[#38bdf8] text-[#030b14] shadow-lg'
                    : 'border-[#1c2d3f] bg-[#0e1824] text-white hover:border-[#2d4560] hover:bg-[#132030]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`truncate font-mono text-sm font-bold ${
                      isSelected ? 'text-[#030b14]' : 'text-white'
                    }`}
                  >
                    {pkg.name}
                  </span>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span
                      className={`rounded-[4px] px-2 py-0.5 font-mono text-[10px] font-bold ${
                        isSelected
                          ? 'bg-[#030b14]/15 text-[#030b14]'
                          : 'bg-[#04070c] text-[#38bdf8] border border-[#1c2d3f]'
                      }`}
                    >
                      {pkg.category}
                    </span>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-[4px] font-mono text-xs font-bold ${
                        isSelected
                          ? 'bg-[#030b14] text-[#34d399]'
                          : 'text-[#64748b] group-hover:text-[#38bdf8]'
                      }`}
                    >
                      {isSelected ? <CheckIcon className="h-3 w-3" /> : '+'}
                    </span>
                  </div>
                </div>

                <p
                  className={`text-xs leading-relaxed ${
                    isSelected
                      ? 'text-[#04070c]'
                      : 'text-[#93c5fd]'
                  }`}
                >
                  {pkg.summary}
                </p>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-8 text-center">
          <p className="font-mono text-sm font-semibold text-white">
            No matching packages found in {activeCategory}.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('All');
            }}
            className="mt-3 rounded-[6px] border border-[#38bdf8] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#030b14] transition-colors"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}