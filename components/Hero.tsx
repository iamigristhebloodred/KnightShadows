'use client';

import { useState } from 'react';
import Link from 'next/link';
import CopyCode from './CopyCode';
import { GitHubIcon } from './Icons';

type ToolId = 'beru' | 'tuipdf' | 'beru_index';

interface BenchmarkItem {
  name: string;
  time: string;
  barWidth: string;
  isBeru?: boolean;
  note?: string;
}

const TOOL_DATA: Record<
  ToolId,
  {
    name: string;
    badgeLetter: string;
    version: string;
    label: string;
    headline: string;
    subtitle: string;
    learnMoreHref: string;
    docsHref: string;
    githubHref: string;
    installCmd: string;
    benchTitle: string;
    benchmarks: BenchmarkItem[];
    manifestSnippet: string;
  }
> = {
  beru: {
    name: 'Beru',
    badgeLetter: 'B',
    version: 'v0.6.2',
    label: 'BERU',
    headline: 'C++ builds at lightspeed',
    subtitle: 'An extremely fast declarative C++ package manager and build orchestrator, written in Rust.',
    learnMoreHref: '/products/beru',
    docsHref: '/docs/beru',
    githubHref: 'https://github.com/KnightShadows/Beru',
    installCmd: 'curl -fsSL https://raw.githubusercontent.com/KnightShadows/Beru/main/install.sh | sh',
    benchTitle: 'Resolving 120 transitive C++ dependencies (cold cache)',
    benchmarks: [
      { name: 'Beru (Rust + PubGrub)', time: '0.42s', barWidth: '100%', isBeru: true, note: 'Fastest' },
      { name: 'vcpkg', time: '9.80s', barWidth: '14%', note: '23x slower' },
      { name: 'Conan 2.0', time: '14.20s', barWidth: '9%', note: '33x slower' },
      { name: 'CMake FetchContent', time: '28.60s', barWidth: '4%', note: '68x slower' },
    ],
    manifestSnippet: `[package]
name = "hyperion-engine"
version = "0.4.0"
edition = "2023"

[dependencies]
fmt = "11.0.2"
spdlog = "1.14.1"
nlohmann-json = "3.11.3"
eigen = "3.4.0"`,
  },
  tuipdf: {
    name: 'tuipdf',
    badgeLetter: 'T',
    version: 'v0.1.1',
    label: 'TUIPDF',
    headline: 'PDFs at terminal speed',
    subtitle: 'Terminal-native, 100% offline pure-Rust document optimizer, compressor, and inspection tool.',
    learnMoreHref: '/products/tuipdf',
    docsHref: 'https://github.com/KnightShadows/tuipdf#readme',
    githubHref: 'https://github.com/KnightShadows/tuipdf',
    installCmd: 'cargo install tuipdf',
    benchTitle: 'Compressing 84MB engineering schematic PDF with image streams',
    benchmarks: [
      { name: 'tuipdf (Rust rayon/flate2)', time: '1.14s', barWidth: '100%', isBeru: true, note: 'Fastest' },
      { name: 'Ghostscript -dPDFSETTINGS=/ebook', time: '8.40s', barWidth: '16%', note: '7.3x slower' },
      { name: 'qpdf --linearize', time: '11.80s', barWidth: '11%', note: '10.3x slower' },
    ],
    manifestSnippet: `$ tuipdf compress --preset high --workers 8 --output release.pdf raw-schematic.pdf
[INFO] Classifying 412 image streams...
[INFO] Rayon parallel re-encoding (DCTDecode 300 DPI)...
[SUCCESS] 84.2 MB -> 18.6 MB (77.9% reduction in 1.14s)`,
  },
  beru_index: {
    name: 'beru_index',
    badgeLetter: 'I',
    version: '223 Recipes',
    label: 'BERU_INDEX',
    headline: 'Curated C++ registry',
    subtitle: '223+ declarative community recipes with cryptographically isolated ABI hashes across OS & compilers.',
    learnMoreHref: '/products/beru-index',
    docsHref: '/products/beru-index',
    githubHref: 'https://github.com/KnightShadows/beru_index',
    installCmd: 'beru search fmt',
    benchTitle: 'Global package index latency & hermetic ABI resolution',
    benchmarks: [
      { name: 'beru_index (Shallow Git tree)', time: '0.08s', barWidth: '100%', isBeru: true, note: 'Instant' },
      { name: 'Conan Center API query', time: '1.45s', barWidth: '12%', note: '18x slower' },
      { name: 'vcpkg registry clone (full git)', time: '6.20s', barWidth: '3%', note: '77x slower' },
    ],
    manifestSnippet: `# recipes/fmt/11.0.2/recipe.toml
[recipe]
name = "fmt"
version = "11.0.2"
source = "https://github.com/fmtlib/fmt/archive/11.0.2.tar.gz"
sha256 = "c2196025e1fc4a...979da2b8b"

[build]
type = "cmake"
flags = ["-DFMT_TEST=OFF", "-DFMT_DOC=OFF"]`,
  },
};

export default function Hero() {
  const [activeTool, setActiveTool] = useState<ToolId>('beru');
  const [activeTab, setActiveTab] = useState<'benchmark' | 'install' | 'manifest'>('benchmark');

  const current = TOOL_DATA[activeTool];

  return (
    <section className="relative overflow-hidden bg-[#070c14] pt-[104px] sm:pt-[116px] lg:pt-[128px] pb-16 lg:pb-24 text-white">
      {/* Background Architectural Grid & Subtle Sky Blue Atmospheric Glow */}
      <div className="pointer-events-none absolute inset-0 ks-grid-pattern opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#38bdf8]/[0.05] blur-[140px]" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[340px] w-[600px] -translate-x-1/2 rounded-full bg-[#34d399]/[0.03] blur-[120px]" />

      <div className="ks-container relative z-10">
        {/* Top Product Selector Navigation Tabs (Nordic Horizon Style) */}
        <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-center gap-2">
          {(['beru', 'tuipdf', 'beru_index'] as const).map((toolId) => {
            const item = TOOL_DATA[toolId];
            const isSelected = activeTool === toolId;
            return (
              <button
                key={toolId}
                type="button"
                onClick={() => {
                  setActiveTool(toolId);
                  setActiveTab('benchmark');
                }}
                className={`group inline-flex items-center gap-2 rounded-[6px] border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-[#38bdf8] bg-[#0e1824] text-[#38bdf8] shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                    : 'border-[#1c2d3f] bg-[#0e1824]/80 text-[#93c5fd] hover:border-[#2d4560] hover:text-white'
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-[3px] font-sans text-[10px] font-black ${
                    isSelected ? 'bg-[#38bdf8] text-[#030b14]' : 'bg-[#1c2d3f] text-[#93c5fd]'
                  }`}
                >
                  {item.badgeLetter}
                </span>
                <span>{item.name}</span>
                <span className="text-[10px] opacity-75 font-normal">({item.version})</span>
              </button>
            );
          })}
        </div>

        {/* Outer Frame with Decorative Precision Hatch Flaps */}
        <div className="relative mx-auto max-w-[1100px]">
          {/* Top Decorative Flap Left */}
          <div className="hidden sm:block absolute -top-6 left-6 z-20">
            <div className="flex items-end">
              <div className="h-9 w-32 rounded-t-[10px] astral-hatch border-t border-l border-[#38bdf8]/50 shadow-md" />
              <div className="h-6 w-16 rounded-tr-[10px] astral-hatch border-t border-r border-[#38bdf8]/50" />
            </div>
          </div>

          {/* Top Decorative Flap Right */}
          <div className="hidden sm:block absolute -top-6 right-8 z-20">
            <div className="h-6 w-44 rounded-t-[8px] astral-hatch border-t border-x border-[#38bdf8]/50 shadow-md" />
          </div>

          {/* Main Hero Spotlight Showcase Container */}
          <div className="relative overflow-hidden rounded-[18px] sm:rounded-[22px] border border-[#1c2d3f] bg-[#0e1824] px-6 py-12 sm:px-12 sm:py-16 lg:px-20 lg:py-20 shadow-[0_24px_80px_-15px_rgba(0,0,0,0.8)]">
            {/* Subtle inner card radial lighting */}
            <div className="pointer-events-none absolute -top-20 left-1/2 h-56 w-[500px] -translate-x-1/2 rounded-full bg-[#38bdf8]/[0.05] blur-3xl" />

            {/* Centered Product Content */}
            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Product Square Badge with Letter */}
              <div className="flex h-16 w-16 items-center justify-center rounded-[14px] border border-[#1c2d3f] bg-[#04070c] shadow-inner shadow-black/60">
                <span className="font-heading text-3xl font-black text-[#38bdf8]">
                  {current.badgeLetter}
                </span>
              </div>

              {/* Uppercase Monospace Tracking Label */}
              <div className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#38bdf8]">
                {current.label}
              </div>

              {/* Hero Headline */}
              <h1 className="mt-4 max-w-3xl font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.04]">
                {current.headline}
              </h1>

              {/* Subheadline */}
              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#93c5fd]">
                {current.subtitle}
              </p>

              {/* Primary Action Button (Solid Ice Sky Blue, Navy Text) */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href={current.learnMoreHref}
                  className="ks-btn bg-[#38bdf8] text-[#030b14] font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-[6px] hover:bg-[#7dd3fc] transition-all duration-150 shadow-[0_0_20px_rgba(56,189,248,0.3)] active:scale-[0.98]"
                >
                  <span>Learn More</span>
                </Link>

                <Link
                  href={current.docsHref}
                  className="ks-btn border border-[#1c2d3f] bg-[#0c1320] text-[#93c5fd] font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-[6px] hover:bg-[#101b2a] hover:text-white hover:border-[#38bdf8]/50 transition-all"
                >
                  <span>Read Docs</span>
                </Link>

                <a
                  href={current.githubHref}
                  target="_blank"
                  rel="noreferrer"
                  className="ks-btn border border-[#1c2d3f] bg-[#0c1320] text-[#93c5fd] font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-[6px] hover:bg-[#101b2a] hover:text-white hover:border-[#38bdf8]/50 transition-all"
                  aria-label="GitHub Repository"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              </div>

              {/* Benchmark & Terminal Showcase Box */}
              <div className="mt-12 w-full max-w-3xl rounded-[12px] border border-[#1c2d3f] bg-[#04070c]/95 p-4 sm:p-6 text-left shadow-2xl backdrop-blur-md">
                {/* Console / Benchmark Header Bar */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#1c2d3f] pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                    <span className="ml-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                      {current.name} Studio
                    </span>
                  </div>

                  {/* Showcase View Switcher Tabs */}
                  <div className="flex items-center gap-1 rounded-[6px] bg-[#070c14] p-1 border border-[#1c2d3f]">
                    <button
                      type="button"
                      onClick={() => setActiveTab('benchmark')}
                      className={`rounded-[4px] px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                        activeTab === 'benchmark'
                          ? 'bg-[#38bdf8] text-[#030b14]'
                          : 'text-[#93c5fd] hover:text-white'
                      }`}
                    >
                      Benchmark
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('install')}
                      className={`rounded-[4px] px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                        activeTab === 'install'
                          ? 'bg-[#38bdf8] text-[#030b14]'
                          : 'text-[#93c5fd] hover:text-white'
                      }`}
                    >
                      Install
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('manifest')}
                      className={`rounded-[4px] px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                        activeTab === 'manifest'
                          ? 'bg-[#38bdf8] text-[#030b14]'
                          : 'text-[#93c5fd] hover:text-white'
                      }`}
                    >
                      Config
                    </button>
                  </div>
                </div>

                {/* Tab 1: Live Benchmark Chart */}
                {activeTab === 'benchmark' && (
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <p className="font-mono text-xs font-medium text-[#93c5fd]">
                        {current.benchTitle}
                      </p>
                      <span className="rounded bg-[#34d399]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#34d399] border border-[#34d399]/30">
                        Lower is better
                      </span>
                    </div>

                    <div className="space-y-3">
                      {current.benchmarks.map((bench) => (
                        <div key={bench.name} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span
                              className={`font-mono font-medium ${
                                bench.isBeru ? 'text-white font-bold' : 'text-[#64748b]'
                              }`}
                            >
                              {bench.name}
                            </span>
                            <div className="flex items-center gap-2 font-mono">
                              <span
                                className={`font-bold ${
                                  bench.isBeru ? 'text-[#38bdf8]' : 'text-[#93c5fd]'
                                }`}
                              >
                                {bench.time}
                              </span>
                              {bench.note && (
                                <span
                                  className={`text-[10px] ${
                                    bench.isBeru
                                      ? 'text-[#34d399] font-bold'
                                      : 'text-[#64748b]'
                                  }`}
                                >
                                  ({bench.note})
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Benchmark Bar */}
                          <div className="h-6 w-full rounded-[4px] bg-[#070c14] p-1 overflow-hidden border border-[#1c2d3f]/60">
                            <div
                              className={`h-full rounded-[3px] transition-all duration-500 flex items-center px-2 text-[10px] font-mono font-bold ${
                                bench.isBeru
                                  ? 'bg-[#38bdf8] text-[#030b14] shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                                  : 'bg-[#1c2d3f] text-[#93c5fd]'
                              }`}
                              style={{ width: bench.barWidth }}
                            >
                              {bench.isBeru ? '⚡ FASTEST' : ''}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab 2: Quick Install Terminal */}
                {activeTab === 'install' && (
                  <div>
                    <p className="mb-2 font-mono text-xs text-[#64748b]">
                      Run in your terminal to install the standalone binary:
                    </p>
                    <CopyCode command={current.installCmd} />
                    <p className="mt-3 font-mono text-[11px] text-[#64748b]">
                      Supports Linux (x86_64, aarch64), macOS (Apple Silicon &amp; Intel), and Windows.
                    </p>
                  </div>
                )}

                {/* Tab 3: Configuration Manifest */}
                {activeTab === 'manifest' && (
                  <div>
                    <pre className="overflow-x-auto rounded-[6px] bg-[#070c14] p-3.5 font-mono text-xs text-[#38bdf8] leading-relaxed border border-[#1c2d3f]">
                      <code>{current.manifestSnippet}</code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}