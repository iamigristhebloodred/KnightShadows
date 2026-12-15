import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import IndexExplorer from '@/components/IndexExplorer';
import PreFooterCTA from '@/components/PreFooterCTA';
import Footer from '@/components/Footer';
import { ExternalLinkIcon, GitHubIcon, IndexIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'beru_index — Global C++ Package Registry (223+ Recipes) | KNIGHTSHADOWS',
  description:
    'Browse 223+ C and C++ package recipes hosted in KnightShadows/beru_index for declarative builds with Beru.',
};

export default function BeruIndexPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#09090b]">
      <Navbar />
      <main id="main-content" className="pt-16">
        {/* Header */}
        <section className="bg-[#fafafa] pb-14 pt-12 lg:pb-20 lg:pt-16 border-b border-[#e4e4e7]">
          <div className="ks-container">
            <div className="flex items-center gap-2 font-mono text-xs text-[#71717a]">
              <Link href="/" className="hover:text-[#09090b]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#09090b]" translate="no">
                beru_index
              </span>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2.5 rounded-[7px] border border-[#e4e4e7] bg-white px-3 py-1.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#f4f4f5] text-[#09090b]">
                    <IndexIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-xs font-medium text-[#3f3f46] tabular-nums">
                    223 Package Recipes · Apache-2.0
                  </span>
                </div>

                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-[-0.03em] text-[#09090b]">
                  The global C++ registry index
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#3f3f46]">
                  A Git-backed index of declarative{' '}
                  <code className="rounded bg-[#e4e4e7]/70 px-1.5 py-0.5 font-mono text-sm font-medium text-[#09090b]" translate="no">
                    recipe.toml
                  </code>{' '}
                  manifests powering Beru. Shallow-cloned to{' '}
                  <code className="rounded bg-[#e4e4e7]/70 px-1.5 py-0.5 font-mono text-sm font-medium text-[#09090b]" translate="no">
                    ~/.beru/index
                  </code>{' '}
                  so dependency resolution stays fast, transparent, and offline-capable.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="https://github.com/KnightShadows/beru_index"
                    target="_blank"
                    rel="noreferrer"
                    className="ks-btn-primary"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>KnightShadows/beru_index</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="ks-terminal lg:col-span-5 p-6 shadow-lg">
                <div className="mb-3 flex items-center justify-between border-b border-[#27272a] pb-2.5">
                  <span className="font-mono text-xs font-medium text-[#60a5fa]" translate="no">
                    fmt/11.0.2/recipe.toml
                  </span>
                  <span className="font-mono text-[11px] text-[#a1a1aa]">Recipe Manifest</span>
                </div>
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#e4e4e7]">
                  <code translate="no">{`[package]
name = "fmt"
version = "11.0.2"

[source]
git = "https://github.com/fmtlib/fmt.git"
tag = "11.0.2"

[build]
system = "cmake"
flags = ["-DFMT_TEST=OFF", "-DFMT_DOC=OFF"]`}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Index Explorer Component */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="ks-container">
            <Suspense fallback={<div className="h-[420px] rounded-[10px] border border-[#e4e4e7] bg-[#fafafa]" />}>
              <IndexExplorer />
            </Suspense>
          </div>
        </section>

        {/* Contributing a Recipe Banner */}
        <section className="border-t border-[#e4e4e7] bg-[#f4f4f5] py-16 text-[#09090b]">
          <div className="ks-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-[#09090b] sm:text-3xl">
                Need a C or C++ library added to the index?
              </h2>
              <p className="mt-1.5 text-sm text-[#52525b]">
                Recipes are plain declarative TOML files. Open a pull request against KnightShadows/beru_index.
              </p>
            </div>
            <a
              href="https://github.com/KnightShadows/beru_index#readme"
              target="_blank"
              rel="noreferrer"
              className="ks-btn-secondary shrink-0"
            >
              <span>Recipe Authoring Guide</span>
              <ExternalLinkIcon className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <PreFooterCTA />
      <Footer />
    </div>
  );
}
