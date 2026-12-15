'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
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
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const rawCategory = searchParams.get('category');
  const initialCategory =
    rawCategory && (rawCategory === 'All' || BERU_PACKAGE_CATEGORIES_ORDER.includes(rawCategory as never))
      ? rawCategory
      : 'All';
  const rawPkg = searchParams.get('pkg');
  const initialPkg = rawPkg && BERU_PACKAGE_MAP[rawPkg] ? rawPkg : 'fmt';

  return (
    <IndexExplorerInner
      key={`${initialQuery}|${initialCategory}|${initialPkg}`}
      initialQuery={initialQuery}
      initialCategory={initialCategory}
      initialPkg={initialPkg}
    />
  );
}

function IndexExplorerInner({
  initialQuery,
  initialCategory,
  initialPkg,
}: {
  initialQuery: string;
  initialCategory: string;
  initialPkg: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [selectedPkg, setSelectedPkg] = useState<string>(initialPkg);

  const categories = ['All', ...BERU_PACKAGE_CATEGORIES_ORDER];
  const selectedMeta = BERU_PACKAGE_MAP[selectedPkg];

  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (activeCategory !== 'All') params.set('category', activeCategory);
    if (selectedPkg && selectedPkg !== 'fmt') params.set('pkg', selectedPkg);
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  }, [query, activeCategory, selectedPkg]);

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
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] p-5 sm:p-7">
        <div className="lg:col-span-6 space-y-2">
          <label htmlFor="pkg-search" className="block font-mono text-xs font-medium text-[#3f3f46]">
            Search {BERU_PACKAGE_CATALOG.length} package recipes
          </label>
          <input
            id="pkg-search"
            type="search"
            spellCheck={false}
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search library or use case (e.g. json, tls, gui, sql)…"
            className="w-full rounded-[7px] border border-[#d4d4d8] bg-white px-4 py-2.5 font-mono text-sm text-[#09090b] placeholder:text-[#71717a] focus:border-[#2563eb]"
          />
          <p className="text-xs text-[#71717a]">
            Filter by library name, category, or intended workload.
          </p>
        </div>

        <div className="lg:col-span-6 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#09090b]" translate="no">
                Selected: {selectedPkg}
              </span>
              {selectedMeta && (
                <span className="rounded border border-[#e4e4e7] bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#52525b]">
                  {selectedMeta.category}
                </span>
              )}
            </div>
            <a
              href={`https://github.com/KnightShadows/beru_index/tree/main/${selectedPkg}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#2563eb] hover:underline"
            >
              <span>Inspect recipe on GitHub</span>
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          </div>
          {selectedMeta && (
            <p className="text-xs leading-relaxed text-[#3f3f46]">{selectedMeta.summary}</p>
          )}
          <CopyCode command={`beru add ${selectedPkg}`} />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Package categories">
        {categories.map((cat) => {
          const count = cat === 'All' ? BERU_PACKAGE_CATALOG.length : CATEGORY_COUNTS[cat] ?? 0;
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat)}
              className={`min-h-[36px] rounded-[6px] border px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                isActive
                  ? 'border-[#09090b] bg-[#09090b] text-white'
                  : 'border-[#e4e4e7] bg-[#fafafa] text-[#3f3f46] hover:border-[#d4d4d8] hover:text-[#09090b]'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#71717a] tabular-nums">
        <span>
          Showing {filtered.length} of {BERU_PACKAGE_CATALOG.length} recipes
        </span>
        <span translate="no">Path layout: &lt;package&gt;/&lt;version&gt;/recipe.toml</span>
      </div>

      {/* Package Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => {
            const isSelected = selectedPkg === pkg.name;
            return (
              <button
                key={pkg.name}
                type="button"
                onClick={() => setSelectedPkg(pkg.name)}
                className={`group flex flex-col justify-between gap-2.5 rounded-[9px] border p-4 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#09090b] bg-[#09090b] text-white'
                    : 'border-[#e4e4e7] bg-[#fafafa] text-[#09090b] hover:border-[#d4d4d8] hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`truncate font-mono text-sm font-semibold ${
                      isSelected ? 'text-white' : 'text-[#09090b]'
                    }`}
                    translate="no"
                  >
                    {pkg.name}
                  </span>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium ${
                        isSelected
                          ? 'bg-white/15 text-[#e4e4e7]'
                          : 'bg-white text-[#52525b] border border-[#e4e4e7]'
                      }`}
                    >
                      {pkg.category}
                    </span>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded font-mono text-xs font-semibold ${
                        isSelected
                          ? 'bg-white text-[#09090b]'
                          : 'text-[#71717a] group-hover:text-[#09090b]'
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected ? <CheckIcon className="h-3 w-3" /> : '+'}
                    </span>
                  </div>
                </div>

                <p
                  className={`text-xs leading-relaxed ${
                    isSelected ? 'text-[#d4d4d8]' : 'text-[#52525b]'
                  }`}
                >
                  {pkg.summary}
                </p>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] p-8 text-center">
          <p className="font-mono text-sm font-semibold text-[#09090b]">
            No matching packages found in {activeCategory}.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('All');
            }}
            className="mt-3 rounded-[6px] border border-[#09090b] px-3.5 py-1.5 font-mono text-xs font-medium text-[#09090b] hover:bg-[#09090b] hover:text-white transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
