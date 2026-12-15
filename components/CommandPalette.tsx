'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BERU_DOC_LINKS } from '@/lib/beru-docs-index';
import { BERU_PACKAGE_CATALOG } from '@/lib/beru-packages';
import { ArrowRightIcon, CloseIcon } from './Icons';

interface PaletteItem {
  id: string;
  kind: 'Page' | 'Docs' | 'Recipe';
  title: string;
  subtitle: string;
  href: string;
}

const CORE_PAGES: PaletteItem[] = [
  { id: 'page-home', kind: 'Page', title: 'Home', subtitle: 'KnightShadows overview & CLI showcase', href: '/' },
  { id: 'page-beru', kind: 'Page', title: 'Beru', subtitle: 'Declarative C++ package manager (v0.6.2)', href: '/products/beru' },
  { id: 'page-tuipdf', kind: 'Page', title: 'tuipdf', subtitle: 'Offline pure-Rust terminal PDF compressor (v0.1.1)', href: '/products/tuipdf' },
  { id: 'page-index', kind: 'Page', title: 'beru_index', subtitle: 'Browse 223+ declarative C++ recipes', href: '/products/beru-index' },
  { id: 'page-about', kind: 'Page', title: 'Organization', subtitle: 'KnightShadows team, principles & licenses', href: '/about' },
];

const DOC_ITEMS: PaletteItem[] = BERU_DOC_LINKS.map((d) => ({
  id: `doc-${d.href}`,
  kind: 'Docs',
  title: d.title,
  subtitle: `The Beru Book · ${d.section}`,
  href: d.href,
}));

const PACKAGE_ITEMS: PaletteItem[] = BERU_PACKAGE_CATALOG.map((p) => ({
  id: `pkg-${p.name}`,
  kind: 'Recipe',
  title: p.name,
  subtitle: `${p.category} — ${p.summary}`,
  href: `/products/beru-index?pkg=${encodeURIComponent(p.name)}`,
}));

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  return <CommandPaletteDialog onClose={onClose} />;
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [...CORE_PAGES, ...DOC_ITEMS.slice(0, 5)];
    }

    const pageMatches = CORE_PAGES.filter(
      (item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    );
    const docMatches = DOC_ITEMS.filter(
      (item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    ).slice(0, 8);
    const pkgMatches = PACKAGE_ITEMS.filter(
      (item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    ).slice(0, 8);

    return [...pageMatches, ...docMatches, ...pkgMatches].slice(0, 14);
  }, [query]);

  const safeActiveIndex = results.length > 0 ? Math.min(activeIndex, results.length - 1) : 0;

  const navigateTo = (href: string) => {
    onClose();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
      return;
    }
    if (e.key === 'Enter' && results[safeActiveIndex]) {
      e.preventDefault();
      navigateTo(results[safeActiveIndex].href);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-[#09090b]/45 backdrop-blur-[2px] px-4 pt-[12vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick search across pages, documentation, and package recipes"
        onKeyDown={handleKeyDown}
        className="w-full max-w-[600px] overflow-hidden rounded-[12px] border border-[#d4d4d8] bg-white shadow-[0_24px_64px_rgba(9,9,11,0.22)]"
      >
        <div className="flex items-center gap-3 border-b border-[#e4e4e7] px-4 py-3">
          <label htmlFor="global-cmd-search" className="sr-only">
            Search pages, Beru docs, or package recipes
          </label>
          <input
            ref={inputRef}
            id="global-cmd-search"
            type="search"
            spellCheck={false}
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search tools, Beru docs, or 223+ C++ recipes…"
            className="w-full bg-transparent font-sans text-sm text-[#09090b] placeholder:text-[#71717a] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[#e4e4e7] bg-[#fafafa] text-[#52525b] hover:text-[#09090b] cursor-pointer"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto overscroll-contain p-2">
          {results.length > 0 ? (
            <ul role="listbox" aria-label="Search results" className="space-y-0.5">
              {results.map((item, idx) => {
                const isActive = idx === safeActiveIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigateTo(item.href)}
                      className={`flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive ? 'bg-[#f4f4f5]' : 'hover:bg-[#fafafa]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                              item.kind === 'Page'
                                ? 'bg-[#09090b] text-white'
                                : item.kind === 'Docs'
                                  ? 'bg-[#eff6ff] text-[#1d4ed8] border border-[#bfdbfe]'
                                  : 'bg-[#f4f4f5] text-[#3f3f46] border border-[#e4e4e7]'
                            }`}
                          >
                            {item.kind}
                          </span>
                          <span className="truncate font-medium text-sm text-[#09090b]" translate="no">
                            {item.title}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#52525b]">{item.subtitle}</p>
                      </div>
                      <ArrowRightIcon
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isActive ? 'text-[#09090b]' : 'text-[#a1a1aa]'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-[#09090b]">No matching pages, docs, or recipes.</p>
              <p className="mt-1 text-xs text-[#71717a]">
                Try searching for a C++ library like <code className="font-mono">fmt</code> or a CLI command like <code className="font-mono">beru add</code>.
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#e4e4e7] bg-[#fafafa] px-4 py-2 font-mono text-[11px] text-[#71717a]">
          <span>↑↓ navigate · ↵ open</span>
          <span>Esc close</span>
        </div>
      </div>
    </div>
  );
}
