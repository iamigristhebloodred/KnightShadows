'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { DocHeading, DocPageData, DocSection } from '@/lib/beru-docs';
import { ArrowRightIcon, BeruIcon, CloseIcon, ExternalLinkIcon, MenuIcon } from './Icons';

export default function BeruDocsShell({
  sections,
  page,
  children,
}: {
  sections: DocSection[];
  page: DocPageData;
  children: React.ReactNode;
}) {
  const [filter, setFilter] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState<string>(page.headings[0]?.id ?? '');

  useEffect(() => {
    if (page.headings.length === 0) return;

    const elements = page.headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          setActiveHeadingId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page.headings]);

  const filteredSections = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return sections;

    return sections
      .map((sec) => {
        const items = sec.items
          .map((item) => {
            const matchesParent = item.title.toLowerCase().includes(q) || item.slug.includes(q);
            const matchingChildren = (item.children ?? []).filter(
              (c) => c.title.toLowerCase().includes(q) || c.slug.includes(q)
            );
            if (matchesParent || matchingChildren.length > 0) {
              return {
                ...item,
                children: matchesParent ? item.children : matchingChildren,
              };
            }
            return null;
          })
          .filter(Boolean) as DocSection['items'];

        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [sections, filter]);

  const renderSidebarContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#e4e4e7] pb-4">
        <Link href="/products/beru" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#fafafa] border border-[#e4e4e7] text-[#09090b]">
            <BeruIcon className="h-4 w-4" />
          </span>
          <div>
            <div className="font-heading text-sm font-semibold text-[#09090b] group-hover:text-[#2563eb] transition-colors">
              The Beru Book
            </div>
            <div className="font-mono text-[10px] font-medium text-[#71717a] tabular-nums">
              v0.6.2 Documentation
            </div>
          </div>
        </Link>
      </div>

      <div>
        <label htmlFor="beru-docs-filter" className="sr-only">
          Filter Beru documentation
        </label>
        <input
          id="beru-docs-filter"
          type="search"
          spellCheck={false}
          autoComplete="off"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search chapters or CLI…"
          className="w-full rounded-[6px] border border-[#d4d4d8] bg-[#fafafa] px-3 py-2 font-mono text-xs text-[#09090b] placeholder:text-[#71717a] focus:border-[#2563eb]"
        />
      </div>

      <nav aria-label="Beru documentation sections" className="space-y-6">
        {filteredSections.map((sec) => (
          <div key={sec.title}>
            <div className="mb-2 font-mono text-[11px] font-medium text-[#71717a]">{sec.title}</div>
            <ul className="space-y-1">
              {sec.items.map((item) => {
                const isActive = page.slug === item.slug;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setMobileNavOpen(false)}
                      className={`block rounded-[6px] px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-[#09090b] text-white font-semibold'
                          : 'text-[#3f3f46] hover:bg-[#f4f4f5] hover:text-[#09090b]'
                      }`}
                    >
                      {item.title}
                    </Link>

                    {item.children && item.children.length > 0 && (
                      <ul className="mt-1 ml-2.5 space-y-0.5 border-l border-[#e4e4e7] pl-2.5">
                        {item.children.map((child) => {
                          const childActive = page.slug === child.slug;
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                aria-current={childActive ? 'page' : undefined}
                                onClick={() => setMobileNavOpen(false)}
                                className={`block rounded-[4px] px-2 py-1 font-mono text-[11px] transition-colors ${
                                  childActive
                                    ? 'bg-[#09090b] font-semibold text-white'
                                    : 'text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#09090b]'
                                }`}
                              >
                                {child.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="ks-container pt-[96px] pb-20">
      {/* Mobile Docs Bar */}
      <div className="mb-6 flex items-center justify-between rounded-[9px] border border-[#e4e4e7] bg-white px-4 py-3 lg:hidden">
        <div className="min-w-0">
          <div className="font-mono text-[10px] font-medium text-[#2563eb]">{page.section}</div>
          <div className="truncate font-heading text-sm font-semibold text-[#09090b]">
            {page.title}
          </div>
        </div>
        <button
          type="button"
          aria-expanded={mobileNavOpen}
          aria-controls="mobile-docs-chapters"
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-[6px] border border-[#d4d4d8] bg-[#fafafa] px-3 py-1.5 font-mono text-xs font-medium text-[#09090b] cursor-pointer"
        >
          {mobileNavOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          <span>Chapters</span>
        </button>
      </div>

      {mobileNavOpen && (
        <div
          id="mobile-docs-chapters"
          className="mb-8 rounded-[10px] border border-[#e4e4e7] bg-white p-5 shadow-lg lg:hidden"
        >
          {renderSidebarContent()}
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Sticky Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-[88px] max-h-[calc(100vh-112px)] overflow-y-auto ks-no-scrollbar rounded-[10px] border border-[#e4e4e7] bg-white p-5">
            {renderSidebarContent()}
          </div>
        </aside>

        {/* Center Documentation Content */}
        <article className="min-w-0 lg:col-span-9 xl:col-span-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e7] pb-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#71717a]">
              <Link href="/" className="hover:text-[#09090b]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/docs/beru" className="hover:text-[#09090b]">
                Beru Docs
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#09090b]">{page.section}</span>
            </div>

            <a
              href={page.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2563eb] hover:underline"
            >
              <span>Source on GitHub</span>
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          </div>

          {children}

          {/* Prev / Next Chapter Cards */}
          <div className="mt-14 grid gap-4 border-t border-[#e4e4e7] pt-8 sm:grid-cols-2">
            {page.prev ? (
              <Link
                href={page.prev.href}
                className="group rounded-[9px] border border-[#e4e4e7] bg-white p-4 transition-colors hover:border-[#09090b]"
              >
                <span className="font-mono text-[10px] font-medium text-[#71717a]">← Previous</span>
                <div className="mt-1 font-heading text-sm font-semibold text-[#09090b] group-hover:text-[#2563eb] transition-colors">
                  {page.prev.title}
                </div>
              </Link>
            ) : (
              <div />
            )}

            {page.next && (
              <Link
                href={page.next.href}
                className="group rounded-[9px] border border-[#e4e4e7] bg-white p-4 text-right transition-colors hover:border-[#09090b]"
              >
                <span className="font-mono text-[10px] font-medium text-[#71717a]">Next →</span>
                <div className="mt-1 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#09090b] group-hover:text-[#2563eb] transition-colors">
                  <span>{page.next.title}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </div>
              </Link>
            )}
          </div>
        </article>

        {/* Right Sticky "On This Page" TOC */}
        <aside className="hidden xl:block xl:col-span-2">
          {page.headings.length > 0 && (
            <div className="sticky top-[88px] max-h-[calc(100vh-112px)] overflow-y-auto ks-no-scrollbar pl-2">
              <div className="mb-3 font-mono text-[11px] font-medium text-[#71717a]">
                On This Page
              </div>
              <ul className="space-y-2 border-l border-[#e4e4e7] pl-3">
                {page.headings.map((h: DocHeading) => {
                  const isCurrent = activeHeadingId === h.id;
                  return (
                    <li key={h.id} className={h.level === 3 ? 'pl-2.5' : ''}>
                      <a
                        href={`#${h.id}`}
                        className={`block text-xs leading-snug transition-colors ${
                          isCurrent
                            ? 'font-semibold text-[#2563eb]'
                            : 'text-[#52525b] hover:text-[#09090b]'
                        }`}
                      >
                        {h.text}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
