import type { Metadata } from 'next';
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
    <div className="min-h-screen bg-[#070c14] text-white">
      <Navbar />
      <main className="pt-[104px] sm:pt-[116px] lg:pt-[128px]">
        {/* Header */}
        <section className="relative overflow-hidden bg-[#0c1320] pb-14 pt-12 lg:pb-20 lg:pt-16 border-b border-[#1c2d3f]">
          <div className="pointer-events-none absolute inset-0 ks-grid-pattern opacity-40" />
          <div className="ks-container relative z-10">
            <div className="flex items-center gap-2 font-mono text-xs text-[#64748b]">
              <Link href="/" className="hover:text-[#38bdf8]">Home</Link>
              <span>/</span>
              <span className="font-semibold text-white">beru_index</span>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-3 rounded-[8px] border border-[#1c2d3f] bg-[#0e1824] px-3.5 py-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[5px] bg-[#132030] text-[#38bdf8]">
                    <IndexIcon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                    223 Package Recipes · Apache-2.0
                  </span>
                </div>

                <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-white">
                  The global C++ registry index
                </h1>

                <p className="text-lg leading-relaxed text-[#93c5fd]">
                  A Git-backed index of declarative <code className="font-mono text-base font-semibold text-[#38bdf8]">recipe.toml</code> manifests powering Beru. Shallow-cloned to <code className="font-mono text-base font-semibold text-[#38bdf8]">~/.beru/index</code> so dependency resolution stays fast, transparent, and offline-capable.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="https://github.com/KnightShadows/beru_index"
                    target="_blank"
                    rel="noreferrer"
                    className="ks-btn-cyan"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>KnightShadows/beru_index</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-6 text-white shadow-xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                    fmt/11.0.2/recipe.toml
                  </span>
                  <span className="font-mono text-[11px] text-[#64748b]">Example Recipe</span>
                </div>
                <pre className="overflow-x-auto rounded-[8px] border border-[#1c2d3f] bg-[#04070c] p-4 font-mono text-xs leading-relaxed text-[#cbd5e1]">
{`[package]
name = "fmt"
version = "11.0.2"

[source]
git = "https://github.com/fmtlib/fmt.git"
tag = "11.0.2"

[build]
system = "cmake"
flags = ["-DFMT_TEST=OFF", "-DFMT_DOC=OFF"]`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Index Explorer Component */}
        <section className="py-12 lg:py-20 bg-[#070c14]">
          <div className="ks-container">
            <IndexExplorer />
          </div>
        </section>

        {/* Contributing a Recipe Banner */}
        <section className="border-t border-[#1c2d3f] bg-[#0c1320] py-16 text-white">
          <div className="ks-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="ks-subtitle">Contribute</span>
              <h2 className="mt-1 font-heading text-2xl font-bold text-white sm:text-3xl">
                Need a C or C++ library added to the index?
              </h2>
              <p className="mt-1.5 text-sm text-[#93c5fd]">
                Recipes are plain declarative TOML files. Open a pull request against KnightShadows/beru_index.
              </p>
            </div>
            <a
              href="https://github.com/KnightShadows/beru_index#readme"
              target="_blank"
              rel="noreferrer"
              className="ks-btn-ghost shrink-0"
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