import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import PreFooterCTA from '@/components/PreFooterCTA';
import Footer from '@/components/Footer';
import CopyCode from '@/components/CopyCode';
import { ExternalLinkIcon, GitHubIcon, TuipdfIcon } from '@/components/Icons';
import { PRODUCTS, TUIPDF_PIPELINE, TUIPDF_TIERS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'tuipdf — Terminal-Native Pure-Rust PDF Toolkit | KNIGHTSHADOWS',
  description:
    'tuipdf is a terminal-native PDF compressor written in pure Rust with zero C dependencies, color-space awareness, and 100% offline privacy.',
};

const TECH_STACK = [
  { name: 'ratatui', role: 'Rich, responsive terminal user interface framework' },
  { name: 'crossterm', role: 'Cross-platform terminal control across Windows, macOS, Linux' },
  { name: 'lopdf', role: 'Low-level PDF object parsing and stream rewriting' },
  { name: 'image', role: 'High-performance pixel decoding and JPEG re-encoding' },
  { name: 'flate2', role: 'Fast Zlib decompression for FlateDecode PDF streams' },
  { name: 'rayon', role: 'Data-parallel multi-core stream processing' },
];

const KEYBOARD_SHORTCUTS = [
  { key: 'Enter', action: 'Cycle compression tier or start compression' },
  { key: 'Tab', action: 'Switch active UI panel focus' },
  { key: 'q / Esc', action: 'Gracefully exit the terminal interface' },
  { key: 'Ctrl+C', action: 'Immediate force quit' },
];

export default function TuipdfPage() {
  const tuipdf = PRODUCTS.find((p) => p.id === 'tuipdf')!;

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#09090b]">
      <Navbar />
      <main id="main-content" className="pt-16">
        {/* Hero */}
        <section className="bg-[#fafafa] pb-16 pt-12 lg:pb-20 lg:pt-16 border-b border-[#e4e4e7]">
          <div className="ks-container">
            <div className="flex items-center gap-2 font-mono text-xs text-[#71717a]">
              <Link href="/" className="hover:text-[#09090b]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#09090b]" translate="no">
                tuipdf
              </span>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5 rounded-[7px] border border-[#e4e4e7] bg-white px-3 py-1.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#f4f4f5] text-[#09090b]">
                    <TuipdfIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-xs font-medium text-[#3f3f46] tabular-nums">
                    {tuipdf.version} · {tuipdf.language} · {tuipdf.license}
                  </span>
                </div>

                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-[-0.03em] text-[#09090b]">
                  Offline PDF compression inside your terminal
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#3f3f46]">
                  {tuipdf.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a href={tuipdf.repoUrl} target="_blank" rel="noreferrer" className="ks-btn-primary">
                    <GitHubIcon className="h-4 w-4" />
                    <span>KnightShadows/tuipdf</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="ks-panel lg:col-span-5 space-y-4 p-6">
                <h2 className="font-heading text-lg font-semibold text-[#09090b]">Install tuipdf</h2>
                {tuipdf.installCommands.map((item) => (
                  <div key={item.label} className="space-y-1.5">
                    <span className="font-mono text-xs font-medium text-[#52525b]">
                      {item.label}
                    </span>
                    <CopyCode command={item.command} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Architecture Pipeline */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="ks-container space-y-12">
            <div className="space-y-2">
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090b]">
                Per-object pure-Rust compression pipeline
              </h2>
              <p className="max-w-2xl text-base text-[#52525b]">
                Vectors, fonts, and page content streams remain untouched while raster imagery is decoded, color-verified, and re-encoded.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TUIPDF_PIPELINE.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#2563eb] tabular-nums">
                      STAGE {stage.step}
                    </span>
                    <span
                      className="rounded border border-[#e4e4e7] bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#09090b]"
                      translate="no"
                    >
                      {stage.module}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-semibold text-[#09090b]">
                    {stage.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525b]">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compression Tiers & Keyboard Shortcuts */}
        <section className="bg-[#f4f4f5] py-16 lg:py-24 text-[#09090b] border-y border-[#e4e4e7]">
          <div className="ks-container grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#09090b]">
                Three compression tiers
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {TUIPDF_TIERS.map((tier) => (
                  <div
                    key={tier.name}
                    className="rounded-[10px] border border-[#e4e4e7] bg-white p-5"
                  >
                    <div className="font-heading text-xl font-semibold text-[#09090b]">
                      {tier.name}
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-[#2563eb] tabular-nums">
                      {tier.quality}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#52525b]">{tier.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#09090b]">
                Keyboard shortcuts
              </h2>
              <div className="divide-y divide-[#e4e4e7] rounded-[10px] border border-[#e4e4e7] bg-white">
                {KEYBOARD_SHORTCUTS.map((sc) => (
                  <div key={sc.key} className="flex items-center justify-between gap-4 p-4">
                    <kbd className="rounded bg-[#09090b] px-2.5 py-1 font-mono text-xs font-medium text-white">
                      {sc.key}
                    </kbd>
                    <span className="text-right text-xs sm:text-sm text-[#3f3f46]">{sc.action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="ks-container space-y-2">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#09090b]">
              Pure-Rust technology stack
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TECH_STACK.map((crate) => (
                <div
                  key={crate.name}
                  className="rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] p-5"
                >
                  <div className="font-mono text-base font-semibold text-[#2563eb]" translate="no">
                    {crate.name}
                  </div>
                  <p className="mt-1.5 text-sm text-[#3f3f46]">{crate.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <PreFooterCTA />
      <Footer />
    </div>
  );
}
