'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRightIcon,
  BeruIcon,
  ChevronDownIcon,
  CloseIcon,
  GitHubIcon,
  IndexIcon,
  KnightLogo,
  MenuIcon,
  TuipdfIcon,
} from './Icons';
import CommandPalette from './CommandPalette';
import { ORG_INFO } from '@/lib/data';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'products' | 'docs' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpenMenu(null);
        setMobileOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isProductsActive = pathname?.startsWith('/products');
  const isDocsActive = pathname?.startsWith('/docs');
  const isIndexActive = pathname === '/products/beru-index';
  const isAboutActive = pathname === '/about';

  return (
    <header ref={navRef} className="fixed left-0 top-0 z-50 w-full max-w-[100vw] overflow-x-clip">
      <div
        className={`flex h-16 w-full items-center border-b transition-colors duration-200 ${
          scrolled
            ? 'border-[#e4e4e7] bg-[#fafafa]/95 backdrop-blur-md'
            : 'border-[#e4e4e7]/80 bg-[#fafafa]/90 backdrop-blur-sm'
        }`}
      >
        <div className="ks-container flex min-w-0 items-center justify-between gap-4">
          {/* Brand + Desktop Links */}
          <div className="flex min-w-0 items-center gap-7 lg:gap-10">
            <Link
              href="/"
              className="flex min-w-0 items-center gap-2.5 text-[#09090b] transition-opacity hover:opacity-80"
              aria-label="KnightShadows Home"
            >
              <KnightLogo className="h-8 w-8 shrink-0" />
              <span
                className="truncate font-heading text-[15px] font-bold tracking-[0.04em] uppercase text-[#09090b]"
                translate="no"
              >
                KNIGHTSHADOWS
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
              {/* Products Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('products')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === 'products'}
                  aria-controls="nav-products-menu"
                  onClick={() => setOpenMenu(openMenu === 'products' ? null : 'products')}
                  className={`flex min-h-[36px] items-center gap-1 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                    isProductsActive || openMenu === 'products'
                      ? 'text-[#09090b]'
                      : 'text-[#52525b] hover:text-[#09090b]'
                  }`}
                >
                  <span>Products</span>
                  <ChevronDownIcon
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      openMenu === 'products' ? 'rotate-180 text-[#09090b]' : ''
                    }`}
                  />
                </button>

                {openMenu === 'products' && (
                  <div id="nav-products-menu" className="absolute left-0 top-full pt-2 w-[340px]">
                    <div className="rounded-[10px] border border-[#e4e4e7] bg-white p-2 shadow-[0_12px_32px_rgba(9,9,11,0.08)]">
                      <Link
                        href="/products/beru"
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 rounded-[7px] p-3 transition-colors hover:bg-[#f4f4f5]"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#f4f4f5] border border-[#e4e4e7] text-[#09090b]">
                          <BeruIcon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-heading text-sm font-semibold text-[#09090b]" translate="no">
                              Beru
                            </span>
                            <span className="rounded bg-[#09090b] px-1.5 py-0.5 font-mono text-[10px] font-medium text-white tabular-nums">
                              v0.6.2
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#52525b]">
                            Declarative C++ package manager &amp; build orchestrator.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/products/tuipdf"
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 rounded-[7px] p-3 transition-colors hover:bg-[#f4f4f5]"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#f4f4f5] border border-[#e4e4e7] text-[#09090b]">
                          <TuipdfIcon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-heading text-sm font-semibold text-[#09090b]" translate="no">
                              tuipdf
                            </span>
                            <span className="rounded border border-[#e4e4e7] bg-[#f4f4f5] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#3f3f46] tabular-nums">
                              v0.1.1
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#52525b]">
                            Offline pure-Rust terminal PDF compressor &amp; toolkit.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/products/beru-index"
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start gap-3 rounded-[7px] p-3 transition-colors hover:bg-[#f4f4f5]"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#f4f4f5] border border-[#e4e4e7] text-[#09090b]">
                          <IndexIcon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-heading text-sm font-semibold text-[#09090b]" translate="no">
                              beru_index
                            </span>
                            <span className="rounded border border-[#bfdbfe] bg-[#eff6ff] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#1d4ed8] tabular-nums">
                              223 Recipes
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#52525b]">
                            Decentralized C/C++ package registry powering Beru.
                          </p>
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Docs Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu('docs')}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === 'docs'}
                  aria-controls="nav-docs-menu"
                  onClick={() => setOpenMenu(openMenu === 'docs' ? null : 'docs')}
                  className={`flex min-h-[36px] items-center gap-1 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                    isDocsActive || openMenu === 'docs'
                      ? 'text-[#09090b]'
                      : 'text-[#52525b] hover:text-[#09090b]'
                  }`}
                >
                  <span>Docs</span>
                  <ChevronDownIcon
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      openMenu === 'docs' ? 'rotate-180 text-[#09090b]' : ''
                    }`}
                  />
                </button>

                {openMenu === 'docs' && (
                  <div id="nav-docs-menu" className="absolute left-0 top-full pt-2 w-[268px]">
                    <div className="rounded-[10px] border border-[#e4e4e7] bg-white p-2 shadow-[0_12px_32px_rgba(9,9,11,0.08)] space-y-0.5">
                      <Link
                        href="/docs/beru"
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center justify-between rounded-[6px] px-3 py-2 text-xs font-semibold text-[#2563eb] hover:bg-[#f4f4f5]"
                      >
                        <span>The Beru Book</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/docs/beru/getting-started"
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-[6px] px-3 py-2 text-xs font-medium text-[#3f3f46] hover:bg-[#f4f4f5] hover:text-[#09090b]"
                      >
                        Getting Started Guide
                      </Link>
                      <Link
                        href="/docs/beru/reference-manifest-berutoml"
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-[6px] px-3 py-2 text-xs font-medium text-[#3f3f46] hover:bg-[#f4f4f5] hover:text-[#09090b]"
                      >
                        Beru.toml Manifest Reference
                      </Link>
                      <Link
                        href="/docs/beru/reference-cli"
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-[6px] px-3 py-2 text-xs font-medium text-[#3f3f46] hover:bg-[#f4f4f5] hover:text-[#09090b]"
                      >
                        CLI Command Reference
                      </Link>
                      <div className="my-1.5 h-px bg-[#e4e4e7]" />
                      <a
                        href="https://github.com/KnightShadows/tuipdf#readme"
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-[6px] px-3 py-2 text-xs font-medium text-[#3f3f46] hover:bg-[#f4f4f5] hover:text-[#09090b]"
                      >
                        tuipdf Documentation ↗
                      </a>
                      <a
                        href="https://github.com/KnightShadows/beru_index#readme"
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-[6px] px-3 py-2 text-xs font-medium text-[#3f3f46] hover:bg-[#f4f4f5] hover:text-[#09090b]"
                      >
                        Recipe Authoring Guide ↗
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/products/beru-index"
                aria-current={isIndexActive ? 'page' : undefined}
                className={`py-1.5 text-sm font-medium transition-colors ${
                  isIndexActive
                    ? 'text-[#09090b] underline decoration-[#2563eb] decoration-2 underline-offset-8'
                    : 'text-[#52525b] hover:text-[#09090b]'
                }`}
              >
                Package Index
              </Link>

              <Link
                href="/about"
                aria-current={isAboutActive ? 'page' : undefined}
                className={`py-1.5 text-sm font-medium transition-colors ${
                  isAboutActive
                    ? 'text-[#09090b] underline decoration-[#2563eb] decoration-2 underline-offset-8'
                    : 'text-[#52525b] hover:text-[#09090b]'
                }`}
              >
                Organization
              </Link>
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setOpenMenu(null);
                setPaletteOpen(true);
              }}
              aria-label="Open quick search (Ctrl+K or Command+K)"
              className="inline-flex min-h-[36px] items-center gap-2 rounded-[6px] border border-[#e4e4e7] bg-white px-2.5 sm:px-3 py-1.5 text-xs font-medium text-[#52525b] transition-colors hover:border-[#d4d4d8] hover:text-[#09090b] cursor-pointer"
            >
              <span>Search</span>
              <kbd className="hidden sm:inline-block rounded border border-[#e4e4e7] bg-[#fafafa] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#71717a]">
                ⌘&nbsp;K
              </kbd>
            </button>

            <a
              href={ORG_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="KnightShadows on GitHub"
              className="hidden sm:inline-flex min-h-[36px] items-center gap-2 rounded-[6px] border border-[#e4e4e7] bg-white px-3 py-1.5 text-xs font-medium text-[#3f3f46] transition-colors hover:border-[#d4d4d8] hover:text-[#09090b]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <Link
              href="/products/beru"
              className="hidden lg:inline-flex ks-btn-short bg-[#09090b] text-white hover:bg-[#27272a]"
            >
              <span>Explore Beru</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-[7px] border border-[#e4e4e7] bg-white text-[#09090b] hover:bg-[#f4f4f5]"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden max-h-[calc(100vh-64px)] overflow-y-auto overscroll-contain border-b border-[#e4e4e7] bg-[#fafafa] px-5 py-6 shadow-xl"
        >
          <div className="flex flex-col gap-1.5">
            <span className="px-3 pt-1 font-mono text-[11px] font-medium text-[#71717a]">Products</span>
            <Link
              href="/products/beru"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[7px] px-3 py-2 text-sm font-semibold text-[#09090b] hover:bg-[#f4f4f5]"
            >
              Beru — C++ Package Manager
            </Link>
            <Link
              href="/products/tuipdf"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[7px] px-3 py-2 text-sm font-semibold text-[#09090b] hover:bg-[#f4f4f5]"
            >
              tuipdf — Terminal PDF Compressor
            </Link>
            <Link
              href="/products/beru-index"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[7px] px-3 py-2 text-sm font-semibold text-[#09090b] hover:bg-[#f4f4f5]"
            >
              beru_index — 223+ C++ Recipes
            </Link>

            <div className="my-2 h-px bg-[#e4e4e7]" />
            <span className="px-3 pt-1 font-mono text-[11px] font-medium text-[#71717a]">Documentation</span>
            <Link
              href="/docs/beru"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[7px] px-3 py-2 text-sm font-semibold text-[#2563eb] hover:bg-[#f4f4f5]"
            >
              The Beru Book
            </Link>
            <Link
              href="/docs/beru/getting-started"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[7px] px-3 py-2 text-sm font-medium text-[#3f3f46] hover:bg-[#f4f4f5]"
            >
              Getting Started Guide
            </Link>
            <Link
              href="/docs/beru/reference-cli"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[7px] px-3 py-2 text-sm font-medium text-[#3f3f46] hover:bg-[#f4f4f5]"
            >
              CLI Command Reference
            </Link>

            <div className="my-2 h-px bg-[#e4e4e7]" />
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[7px] px-3 py-2 text-sm font-semibold text-[#09090b] hover:bg-[#f4f4f5]"
            >
              Organization
            </Link>

            <a
              href={ORG_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="ks-btn-primary mt-3 w-full"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View KnightShadows on GitHub</span>
            </a>
          </div>
        </div>
      )}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </header>
  );
}
