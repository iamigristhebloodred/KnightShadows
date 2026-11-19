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
    <div className="min-h-screen bg-[#070c14] text-white">
      <Navbar />
      <main className="pt-[104px] sm:pt-[116px] lg:pt-[128px]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#0c1320] pb-16 pt-12 lg:pb-24 lg:pt-16 border-b border-[#1c2d3f]">
          <div className="pointer-events-none absolute inset-0 ks-grid-pattern opacity-40" />
          <div className="ks-container relative z-10">
            <div className="flex items-center gap-2 font-mono text-xs text-[#64748b]">
              <Link href="/" className="hover:text-[#38bdf8]">Home</Link>
              <span>/</span>
              <span className="font-semibold text-white">tuipdf</span>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-3 rounded-[8px] border border-[#1c2d3f] bg-[#0e1824] px-3.5 py-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[5px] bg-[#132030] text-[#38bdf8]">
                    <TuipdfIcon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                    {tuipdf.version} · {tuipdf.language} · {tuipdf.license}
                  </span>
                </div>

                <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-white">
                  Offline PDF compression inside your terminal
                </h1>

                <p className="text-lg leading-relaxed text-[#93c5fd]">
                  {tuipdf.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={tuipdf.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ks-btn-cyan"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>KnightShadows/tuipdf</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4 rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-6 shadow-xl">
                <h2 className="font-heading text-lg font-bold text-white">Install tuipdf</h2>
                {tuipdf.installCommands.map((item) => (
                  <div key={item.label} className="space-y-1.5">
                    <span className="font-mono text-xs font-semibold text-[#64748b]">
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
        <section className="py-16 lg:py-24 bg-[#070c14]">
          <div className="ks-container space-y-12">
            <div className="space-y-2">
              <span className="ks-subtitle">Architecture</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
                Per-object pure-Rust compression pipeline
              </h2>
              <p className="max-w-2xl text-base text-[#93c5fd]">
                Vectors, fonts, and page content streams remain untouched while raster imagery is intelligently decoded, color-corrected, and re-encoded.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TUIPDF_PIPELINE.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-6 shadow-sm hover:border-[#2d4560] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#38bdf8]">STAGE {stage.step}</span>
                    <span className="rounded bg-[#132030] border border-[#1c2d3f] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                      {stage.module}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-bold text-white">{stage.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#93c5fd]">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compression Tiers & Keyboard Shortcuts */}
        <section className="bg-[#0c1320] py-16 lg:py-24 text-white border-y border-[#1c2d3f]">
          <div className="ks-container grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <span className="ks-subtitle">Profiles</span>
              <h2 className="font-heading text-3xl font-bold text-white">Three compression tiers</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {TUIPDF_TIERS.map((tier) => (
                  <div key={tier.name} className="rounded-[12px] border border-[#1c2d3f] bg-[#0e1824] p-5 hover:border-[#2d4560] transition-colors">
                    <div className="font-heading text-xl font-bold text-[#38bdf8]">{tier.name}</div>
                    <div className="mt-1 font-mono text-xs font-semibold text-white">{tier.quality}</div>
                    <p className="mt-3 text-xs leading-relaxed text-[#64748b]">{tier.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <span className="ks-subtitle">TUI Ergonomics</span>
              <h2 className="font-heading text-3xl font-bold text-white">Keyboard Shortcuts</h2>
              <div className="divide-y divide-[#1c2d3f] rounded-[12px] border border-[#1c2d3f] bg-[#0e1824]">
                {KEYBOARD_SHORTCUTS.map((sc) => (
                  <div key={sc.key} className="flex items-center justify-between gap-4 p-4">
                    <kbd className="rounded bg-[#38bdf8] px-2.5 py-1 font-mono text-xs font-bold text-[#030b14]">
                      {sc.key}
                    </kbd>
                    <span className="text-right text-xs sm:text-sm text-[#93c5fd]">{sc.action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="py-16 lg:py-24 bg-[#070c14]">
          <div className="ks-container space-y-2">
            <span className="ks-subtitle">Dependencies</span>
            <h2 className="font-heading text-3xl font-bold text-white">Pure-Rust technology stack</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TECH_STACK.map((crate) => (
                <div
                  key={crate.name}
                  className="rounded-[12px] border border-[#1c2d3f] bg-[#0e1824] p-5 hover:border-[#2d4560] transition-colors"
                >
                  <div className="font-mono text-base font-bold text-[#38bdf8]">{crate.name}</div>
                  <p className="mt-1.5 text-sm text-[#93c5fd]">{crate.role}</p>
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