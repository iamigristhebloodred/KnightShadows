'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import CopyCode from './CopyCode';
import { ArrowRightIcon, GitHubIcon } from './Icons';

type ToolId = 'beru' | 'tuipdf' | 'beru_index';
type WorkbenchTab = 'output' | 'config' | 'install';

interface ToolSpecimen {
  id: ToolId;
  name: string;
  version: string;
  license: string;
  role: string;
  href: string;
  ctaLabel: string;
  githubHref: string;
  installCmd: string;
  platformNote: string;
  commandLabel: string;
  terminalOutput: string;
  configTitle: string;
  configSnippet: string;
}

const TOOL_SPECIMENS: Record<ToolId, ToolSpecimen> = {
  beru: {
    id: 'beru',
    name: 'Beru',
    version: 'v0.6.2',
    license: 'MIT OR Apache-2.0',
    role: 'Declarative C++ package manager & build orchestrator',
    href: '/products/beru',
    ctaLabel: 'Explore Beru',
    githubHref: 'https://github.com/KnightShadows/beru',
    installCmd: 'curl -sSL https://raw.githubusercontent.com/KnightShadows/Beru/main/install.sh | bash',
    platformNote: 'Prebuilt static binaries for Linux (musl/glibc), macOS (arm64/x64), and Windows.',
    commandLabel: '$ beru build --release',
    terminalOutput: `Resolving graph from ~/.beru/index (223 recipes)
  ├─ fmt       11.0.2   sha256:9a4f2c  [abi cached]
  ├─ spdlog    1.14.1   sha256:3c8e1b  [abi cached]
  └─ nlohmann  3.11.3   sha256:7d12a0  [abi cached]

Verified Beru.lock (PubGrub SAT)
Synthesized build/beru-toolchain.cmake
Built target hyperion-engine in 1.18s`,
    configTitle: 'Beru.toml',
    configSnippet: `[package]
name = "hyperion-engine"
version = "0.4.0"
cxx_standard = "c++20"

[dependencies]
fmt = "11.0.2"
spdlog = "1.14.1"
nlohmann-json = "3.11.3"
eigen = "3.4.0"

[profile.release]
opt-level = 3
lto = true`,
  },
  tuipdf: {
    id: 'tuipdf',
    name: 'tuipdf',
    version: 'v0.1.1',
    license: 'MPL-2.0',
    role: 'Offline pure-Rust PDF compressor & terminal toolkit',
    href: '/products/tuipdf',
    ctaLabel: 'Explore tuipdf',
    githubHref: 'https://github.com/KnightShadows/tuipdf',
    installCmd: 'cargo install tuipdf',
    platformNote: 'Pure Rust with zero C library dependencies. Runs offline on Linux, macOS, and Windows.',
    commandLabel: '$ tuipdf compress --preset medium report.pdf',
    terminalOutput: `Parsing PDF cross-reference tables (lopdf)
  ├─ Raster streams   48 classified (RGB / CMYK / ICC)
  ├─ Vector & fonts   preserved untouched
  └─ Indexed masks    skipped for exact fidelity

Re-encoding via rayon across 8 threads (75% quality)
Wrote report.compressed.pdf — zero uploads`,
    configTitle: 'Quality tiers',
    configSnippet: `# Built-in tuipdf compression presets
[tier.low]
jpeg_quality = 85     # Archival fidelity & stream cleanup

[tier.medium]
jpeg_quality = 75     # Balanced everyday document size

[tier.high]
jpeg_quality = 50     # Maximum reduction + metadata strip`,
  },
  beru_index: {
    id: 'beru_index',
    name: 'beru_index',
    version: '223 Recipes',
    license: 'Apache-2.0',
    role: 'Decentralized Git-backed C++ recipe registry',
    href: '/products/beru-index',
    ctaLabel: 'Browse 223 recipes',
    githubHref: 'https://github.com/KnightShadows/beru_index',
    installCmd: 'beru index update && beru search fmt',
    platformNote: 'Shallow-cloned to ~/.beru/index for air-gapped --offline resolution.',
    commandLabel: '$ beru search graphics',
    terminalOutput: `Reading local index ~/.beru/index (shallow git)
Matched 14 C/C++ package recipes:
  raylib   5.5     Simple game programming library
  sdl2     2.30.8  Cross-platform hardware abstraction
  imgui    1.91.5  Bloat-free immediate-mode GUI
  glfw     3.4     OpenGL & Vulkan windowing context`,
    configTitle: 'fmt/11.0.2/recipe.toml',
    configSnippet: `[package]
name = "fmt"
version = "11.0.2"
license = "MIT"

[source]
git = "https://github.com/fmtlib/fmt.git"
tag = "11.0.2"

[build]
system = "cmake"
flags = ["-DFMT_TEST=OFF", "-DFMT_DOC=OFF"]`,
  },
};

export default function Hero() {
  const [activeTool, setActiveTool] = useState<ToolId>('beru');
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('output');
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-animate]', {
        y: 12,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const current = TOOL_SPECIMENS[activeTool];

  return (
    <section
      ref={heroRef}
      className="bg-[#fafafa] pt-[112px] pb-16 sm:pt-[128px] sm:pb-20 lg:pt-[140px] lg:pb-24 text-[#09090b]"
    >
      <div className="ks-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Editorial Headline & Plain Copy */}
          <div className="min-w-0 lg:col-span-6 space-y-6 lg:pt-2">
            <div data-hero-animate className="inline-flex items-center gap-2 text-sm text-[#52525b]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#2563eb]" aria-hidden="true" />
              <span>
                Open-source Rust systems tooling — <span className="font-mono text-xs font-semibold text-[#09090b]">Beru v0.6.2</span>
              </span>
            </div>

            <h1
              data-hero-animate
              className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#09090b]"
            >
              Local-first developer tools built in Rust.
            </h1>

            <p data-hero-animate className="max-w-xl text-base sm:text-lg leading-[1.65] text-[#3f3f46]">
              <strong className="font-semibold text-[#09090b]">Beru</strong> resolves C++ builds with PubGrub SAT proofs,{' '}
              <strong className="font-semibold text-[#09090b]">beru_index</strong> curates 223+ declarative recipes, and{' '}
              <strong className="font-semibold text-[#09090b]">tuipdf</strong> compresses PDFs offline in your terminal.
            </p>

            <div data-hero-animate className="flex flex-wrap items-center gap-3 pt-1">
              <Link href={current.href} className="ks-btn-primary">
                <span>{current.ctaLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <Link href="/docs/beru" className="ks-btn-secondary">
                <span>Read documentation</span>
              </Link>

              <a
                href={current.githubHref}
                target="_blank"
                rel="noreferrer"
                aria-label={`${current.name} repository on GitHub`}
                className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-[7px] border border-[#e4e4e7] bg-white text-[#3f3f46] transition-colors hover:border-[#d4d4d8] hover:text-[#09090b]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            </div>

            {/* Clean Ruled Facts Strip */}
            <dl
              data-hero-animate
              className="grid grid-cols-3 gap-6 border-t border-[#e4e4e7] pt-6 tabular-nums"
            >
              <div>
                <dt className="text-xs text-[#71717a]">Build engine</dt>
                <dd className="mt-1 font-heading text-lg font-semibold text-[#09090b]">Beru v0.6.2</dd>
              </div>
              <div>
                <dt className="text-xs text-[#71717a]">Package index</dt>
                <dd className="mt-1 font-heading text-lg font-semibold text-[#09090b]">223+ recipes</dd>
              </div>
              <div>
                <dt className="text-xs text-[#71717a]">Cloud telemetry</dt>
                <dd className="mt-1 font-heading text-lg font-semibold text-[#09090b]">Zero bytes</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Obsidian Terminal Specimen */}
          <div data-hero-animate className="min-w-0 lg:col-span-6">
            <div className="ks-terminal overflow-hidden shadow-[0_20px_50px_-20px_rgba(9,9,11,0.28)]">
              {/* Top Tool Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272a] bg-[#18181b] px-4 py-2.5">
                <div role="tablist" aria-label="KnightShadows tools" className="flex items-center gap-1">
                  {(['beru', 'tuipdf', 'beru_index'] as const).map((toolId) => {
                    const item = TOOL_SPECIMENS[toolId];
                    const isSelected = activeTool === toolId;
                    return (
                      <button
                        key={toolId}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => {
                          setActiveTool(toolId);
                          setActiveTab('output');
                        }}
                        className={`rounded-[5px] px-2.5 py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#27272a] text-white'
                            : 'text-[#a1a1aa] hover:text-white'
                        }`}
                        translate="no"
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>

                <div role="tablist" aria-label="Specimen views" className="flex items-center gap-1">
                  {(
                    [
                      { id: 'output', label: 'CLI' },
                      { id: 'config', label: 'Config' },
                      { id: 'install', label: 'Install' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-[5px] px-2 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-[#2563eb] text-white'
                          : 'text-[#a1a1aa] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specimen Body */}
              <div className="p-5 sm:p-6 min-h-[280px] flex flex-col justify-between">
                {activeTab === 'output' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#27272a] pb-2.5 text-xs font-mono">
                      <code className="text-[#60a5fa]" translate="no">
                        {current.commandLabel}
                      </code>
                      <span className="text-[#a1a1aa] tabular-nums">{current.version}</span>
                    </div>
                    <pre className="overflow-x-auto ks-no-scrollbar font-mono text-xs sm:text-[13px] leading-[1.7] text-[#e4e4e7]">
                      <code translate="no">{current.terminalOutput}</code>
                    </pre>
                  </div>
                )}

                {activeTab === 'config' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#27272a] pb-2.5 text-xs font-mono">
                      <span className="text-[#60a5fa]" translate="no">
                        {current.configTitle}
                      </span>
                      <span className="text-[#a1a1aa]">{current.license}</span>
                    </div>
                    <pre className="overflow-x-auto ks-no-scrollbar font-mono text-xs sm:text-[13px] leading-[1.7] text-[#e4e4e7]">
                      <code translate="no">{current.configSnippet}</code>
                    </pre>
                  </div>
                )}

                {activeTab === 'install' && (
                  <div className="space-y-4 my-auto">
                    <p className="font-mono text-xs text-[#d4d4d8]">
                      Install {current.name} locally:
                    </p>
                    <CopyCode command={current.installCmd} className="border-[#3f3f46] bg-[#18181b]" />
                    <p className="text-xs leading-relaxed text-[#a1a1aa]">{current.platformNote}</p>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between border-t border-[#27272a] pt-3 text-xs text-[#a1a1aa]">
                  <span className="truncate">{current.role}</span>
                  <Link
                    href={current.href}
                    className="shrink-0 font-mono font-medium text-[#60a5fa] hover:underline ml-3"
                  >
                    Overview →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
