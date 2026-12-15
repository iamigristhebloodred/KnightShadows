'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import CopyCode from './CopyCode';
import {
  ArrowRightIcon,
  BeruIcon,
  ExternalLinkIcon,
  IndexIcon,
  TuipdfIcon,
} from './Icons';
import {
  BERU_COMPARISON,
  BERU_INDEX_PACKAGES,
  TUIPDF_PIPELINE,
  TUIPDF_TIERS,
} from '@/lib/data';
import { BERU_PACKAGE_MAP } from '@/lib/beru-packages';

export default function ProductShowcase() {
  const [beruTab, setBeruTab] = useState<'matrix' | 'manifest' | 'setup'>('matrix');
  const [selectedTier, setSelectedTier] = useState(1);
  const [selectedStage, setSelectedStage] = useState(0);
  const [pkgQuery, setPkgQuery] = useState('');
  const [selectedPkg, setSelectedPkg] = useState('fmt');

  const filteredPackages = useMemo(() => {
    const q = pkgQuery.trim().toLowerCase();
    const list = q
      ? BERU_INDEX_PACKAGES.filter((name) => name.toLowerCase().includes(q))
      : ['fmt', 'spdlog', 'nlohmann-json', 'boost', 'eigen', 'raylib', 'grpc', 'openssl', 'sqlite3', 'catch2', 'imgui', 'vulkan'];
    return list.slice(0, 12);
  }, [pkgQuery]);

  const activeStage = TUIPDF_PIPELINE[selectedStage] ?? TUIPDF_PIPELINE[0];

  const handleTuiKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedTier((prev) => (prev + 1) % TUIPDF_TIERS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedTier((prev) => (prev - 1 + TUIPDF_TIERS.length) % TUIPDF_TIERS.length);
    }
  };

  return (
    <section id="products" className="py-20 lg:py-24 bg-white text-[#09090b] border-t border-[#e4e4e7]">
      <div className="ks-container">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-[#09090b]">
              Deterministic builds and offline utilities
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#52525b]">
            Single-binary Rust tools engineered for reproducible C++ dependency graphs and private local execution.
          </p>
        </div>

        {/* Flagship Panel: BERU */}
        <div className="rounded-[12px] border border-[#e4e4e7] bg-[#fafafa] overflow-hidden">
          <div className="flex flex-col justify-between gap-6 border-b border-[#e4e4e7] bg-white px-6 py-7 sm:px-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[#e4e4e7] bg-[#fafafa] text-[#09090b]">
                <BeruIcon className="h-5 w-5" />
              </span>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-2xl font-semibold text-[#09090b]" translate="no">
                    Beru
                  </h3>
                  <span className="rounded bg-[#09090b] px-2 py-0.5 font-mono text-[11px] font-medium text-white tabular-nums">
                    v0.6.2
                  </span>
                  <span className="font-mono text-xs text-[#71717a]">MIT OR Apache-2.0</span>
                </div>
                <p className="max-w-2xl text-sm sm:text-base text-[#3f3f46]">
                  Declarative C++ package manager &amp; build orchestrator with PubGrub SAT proofs and cryptographic ABI isolation.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link href="/products/beru" className="ks-btn-primary">
                <span>Inspect Beru</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link href="/docs/beru" className="ks-btn-secondary">
                <span>Read The Beru Book</span>
              </Link>
              <a
                href="https://github.com/KnightShadows/beru"
                target="_blank"
                rel="noreferrer"
                aria-label="Beru repository on GitHub"
                className="ks-btn-secondary px-3"
              >
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Interactive Workbench Panel */}
          <div className="p-6 sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e4e4e7] pb-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-heading text-base font-semibold text-[#09090b]">
                  Inside the Beru engine
                </p>
                <p className="text-sm text-[#52525b]">
                  Compare dependency solvers, inspect declarative manifests, or verify your local C++ toolchain.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Beru engine views"
                className="inline-flex flex-wrap gap-1 rounded-[7px] bg-white p-1 border border-[#e4e4e7]"
              >
                {[
                  { id: 'matrix', label: 'Comparison' },
                  { id: 'manifest', label: 'Beru.toml & Script' },
                  { id: 'setup', label: 'beru setup' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={beruTab === tab.id}
                    onClick={() => setBeruTab(tab.id as 'matrix' | 'manifest' | 'setup')}
                    className={`rounded-[5px] px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer ${
                      beruTab === tab.id
                        ? 'bg-[#09090b] text-white'
                        : 'text-[#52525b] hover:text-[#09090b]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {beruTab === 'matrix' && (
              <div className="overflow-x-auto ks-no-scrollbar rounded-[8px] border border-[#e4e4e7] bg-white">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#e4e4e7] bg-[#f4f4f5] font-mono text-xs text-[#52525b]">
                      <th className="py-3 px-4 font-medium">Capability</th>
                      <th className="py-3 px-3 font-medium">CMake FetchContent</th>
                      <th className="py-3 px-3 font-medium">Conan 2.0</th>
                      <th className="py-3 px-3 font-medium">vcpkg</th>
                      <th className="py-3 px-4 font-semibold text-[#09090b]">Beru</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e4e4e7]">
                    {BERU_COMPARISON.map((row) => (
                      <tr key={row.capability} className="transition-colors hover:bg-[#fafafa]">
                        <td className="py-3 px-4 font-medium text-[#09090b]">{row.capability}</td>
                        <td className="py-3 px-3 font-mono text-xs text-[#71717a]">{row.cmake}</td>
                        <td className="py-3 px-3 font-mono text-xs text-[#52525b]">{row.conan}</td>
                        <td className="py-3 px-3 font-mono text-xs text-[#52525b]">{row.vcpkg}</td>
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-[#15803d]">
                          ✓ {row.beru}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {beruTab === 'manifest' && (
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="ks-terminal p-5">
                  <div className="mb-3 flex items-center justify-between border-b border-[#27272a] pb-2.5">
                    <span className="font-mono text-xs font-medium text-[#60a5fa]" translate="no">
                      Beru.toml — Declarative Manifest
                    </span>
                    <span className="font-mono text-[11px] text-[#a1a1aa]">C++20</span>
                  </div>
                  <pre className="overflow-x-auto ks-no-scrollbar font-mono text-xs leading-relaxed text-[#e4e4e7]">
                    <code translate="no">{`[package]
name = "my-engine"
version = "0.1.0"
cxx_standard = "c++20"

[dependencies]
fmt = "11.0.2"
spdlog = "1.14.1"

[profile.release]
opt-level = 3
lto = true`}</code>
                  </pre>
                </div>

                <div className="ks-terminal p-5">
                  <div className="mb-3 flex items-center justify-between border-b border-[#27272a] pb-2.5">
                    <span className="font-mono text-xs font-medium text-[#60a5fa]" translate="no">
                      script.cpp — Single-File Run
                    </span>
                    <span className="font-mono text-[11px] text-[#a1a1aa]" translate="no">
                      $ beru run script.cpp
                    </span>
                  </div>
                  <pre className="overflow-x-auto ks-no-scrollbar font-mono text-xs leading-relaxed text-[#e4e4e7]">
                    <code translate="no">{`// /// beru
// [dependencies]
// fmt = "11.0.2"
// ///

#include <fmt/core.h>

int main() {
    fmt::print("Hello from zero-ceremony Beru!\\n");
    return 0;
}`}</code>
                  </pre>
                </div>
              </div>
            )}

            {beruTab === 'setup' && (
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="ks-terminal p-5">
                  <div className="border-b border-[#27272a] pb-2.5">
                    <span className="font-mono text-xs font-medium text-[#60a5fa]" translate="no">
                      $ beru setup
                    </span>
                  </div>
                  <pre className="mt-3 overflow-x-auto ks-no-scrollbar font-mono text-xs leading-relaxed text-[#e4e4e7]">
                    <code translate="no">{`=== Beru Environment & Toolchain Setup ===

  git             [OK]     git version 2.43.0
  cmake           [OK]     cmake version 3.28.3 (>= 3.20)
  C++ compiler    [OK]     clang version 18.1.3
  ninja           [OK]     ninja 1.11.1
  PATH            [OK]     ~/.beru/bin is in PATH

Success: All prerequisites are met!`}</code>
                  </pre>
                </div>
                <div className="flex flex-col justify-between gap-4 rounded-[10px] border border-[#e4e4e7] bg-white p-5">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#2563eb]">
                      Cryptographic ABI Isolation
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#3f3f46]">
                      Dependencies compile once and cache globally under{' '}
                      <code className="rounded bg-[#f4f4f5] px-1.5 py-0.5 font-mono text-xs text-[#09090b]" translate="no">
                        ~/.beru/cache/builds/&lt;abi-hash&gt;/
                      </code>
                      . Every hash encodes compiler, version, stdlib, architecture, OS, build type, C++ standard, and feature flags.
                    </p>
                  </div>
                  <CopyCode command="beru new my-engine --type executable --cxx-std c++20" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Product 2 & 3 Grid: tuipdf & beru_index */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* TUIPDF Card */}
          <article className="ks-panel min-w-0 flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#e4e4e7] bg-[#fafafa] text-[#09090b]">
                    <TuipdfIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-xl font-semibold text-[#09090b]" translate="no">
                        tuipdf
                      </span>
                      <span className="rounded border border-[#e4e4e7] bg-[#f4f4f5] px-2 py-0.5 font-mono text-[11px] font-medium text-[#3f3f46] tabular-nums">
                        v0.1.1
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#71717a]">Pure Rust · MPL-2.0</span>
                  </div>
                </div>
                <a
                  href="https://github.com/KnightShadows/tuipdf"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="tuipdf repository on GitHub"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[6px] border border-[#e4e4e7] bg-white px-3 py-1 font-mono text-xs font-medium text-[#3f3f46] transition-colors hover:border-[#d4d4d8] hover:text-[#09090b]"
                >
                  <span>GitHub</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-semibold text-[#09090b]">
                Terminal-native PDF toolkit
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#52525b]">
                Compress and inspect PDFs locally inside a keyboard-driven TUI. Zero cloud uploads, zero C dependencies, and full CMYK / ICCBased color fidelity.
              </p>

              {/* Interactive Compression Profile Selector + Terminal */}
              <div className="mt-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#71717a]">
                    Compression tiers
                  </span>
                  <div className="flex gap-1" role="tablist" aria-label="tuipdf compression tiers">
                    {TUIPDF_TIERS.map((tier, idx) => (
                      <button
                        key={tier.name}
                        type="button"
                        role="tab"
                        aria-selected={selectedTier === idx}
                        onClick={() => setSelectedTier(idx)}
                        className={`rounded-[5px] px-2.5 py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                          selectedTier === idx
                            ? 'bg-[#09090b] text-white'
                            : 'bg-[#f4f4f5] text-[#52525b] hover:text-[#09090b]'
                        }`}
                      >
                        {tier.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Keyboard-Interactive ratatui Terminal Pane */}
                <div
                  tabIndex={0}
                  role="region"
                  aria-label="Simulated tuipdf terminal preview. Press Enter or Arrow keys to cycle compression tiers."
                  onKeyDown={handleTuiKeyDown}
                  className="ks-terminal p-4 font-mono text-xs focus-visible:outline-2 focus-visible:outline-[#2563eb]"
                >
                  <div className="flex items-center justify-between border-b border-[#27272a] pb-2 text-[11px]">
                    <span className="font-semibold text-[#60a5fa]" translate="no">
                      tuipdf v0.1.1
                    </span>
                    <span className="text-[#a1a1aa]">[Enter / ← →] cycle tier</span>
                  </div>
                  <div className="mt-3 space-y-1.5 tabular-nums">
                    <div className="flex items-center justify-between">
                      <span className="text-[#a1a1aa]">Profile</span>
                      <span className="font-semibold text-white">
                        {TUIPDF_TIERS[selectedTier].name} ({TUIPDF_TIERS[selectedTier].quality})
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#a1a1aa]">ColorSpace</span>
                      <span className="text-[#e4e4e7]">RGB · CMYK · ICCBased ✓</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#a1a1aa]">Vectors &amp; Fonts</span>
                      <span className="text-[#4ade80]">Preserved untouched</span>
                    </div>
                  </div>
                  <p className="mt-3 border-t border-[#27272a] pt-2.5 font-sans text-xs leading-relaxed text-[#d4d4d8]">
                    {TUIPDF_TIERS[selectedTier].note}
                  </p>
                </div>

                {/* Interactive 6-Stage Pipeline */}
                <div className="pt-1">
                  <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="tuipdf processing stages">
                    {TUIPDF_PIPELINE.map((stage, idx) => (
                      <button
                        key={stage.step}
                        type="button"
                        role="tab"
                        aria-selected={selectedStage === idx}
                        onClick={() => setSelectedStage(idx)}
                        className={`rounded-[5px] border px-2 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer tabular-nums ${
                          selectedStage === idx
                            ? 'border-[#09090b] bg-[#09090b] text-white'
                            : 'border-[#e4e4e7] bg-[#fafafa] text-[#3f3f46] hover:border-[#d4d4d8]'
                        }`}
                      >
                        {stage.step} {stage.name}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-3 rounded-[6px] border border-[#e4e4e7] bg-[#fafafa] px-3 py-2 text-xs">
                    <span className="text-[#3f3f46]">{activeStage.detail}</span>
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-[#2563eb]" translate="no">
                      {activeStage.module}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <CopyCode command="cargo install tuipdf" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  href="/products/tuipdf"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:underline"
                >
                  <span>Inspect tuipdf architecture</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <span className="font-mono text-xs text-[#71717a]" translate="no">
                  ratatui · lopdf · rayon
                </span>
              </div>
            </div>
          </article>

          {/* BERU_INDEX Card */}
          <article className="ks-panel min-w-0 flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#e4e4e7] bg-[#fafafa] text-[#09090b]">
                    <IndexIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-xl font-semibold text-[#09090b]" translate="no">
                        beru_index
                      </span>
                      <span className="rounded border border-[#bfdbfe] bg-[#eff6ff] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1d4ed8] tabular-nums">
                        223 Recipes
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#71717a]">TOML Registry · Apache-2.0</span>
                  </div>
                </div>
                <a
                  href="https://github.com/KnightShadows/beru_index"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="beru_index repository on GitHub"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[6px] border border-[#e4e4e7] bg-white px-3 py-1 font-mono text-xs font-medium text-[#3f3f46] transition-colors hover:border-[#d4d4d8] hover:text-[#09090b]"
                >
                  <span>GitHub</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-semibold text-[#09090b]">
                Global C++ package registry
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#52525b]">
                Decentralized Git-backed recipe index hosting 223+ C and C++ libraries. Shallow-cloned to{' '}
                <code className="rounded bg-[#f4f4f5] px-1.5 py-0.5 font-mono text-xs font-medium text-[#09090b]" translate="no">
                  ~/.beru/index
                </code>{' '}
                for offline resolution.
              </p>

              {/* Live Mini Package Filter */}
              <div className="mt-6 rounded-[8px] border border-[#e4e4e7] bg-[#fafafa] p-4">
                <div className="flex items-center gap-2">
                  <label htmlFor="home-pkg-filter" className="sr-only">
                    Filter 223 recipes
                  </label>
                  <input
                    id="home-pkg-filter"
                    type="search"
                    spellCheck={false}
                    autoComplete="off"
                    value={pkgQuery}
                    onChange={(e) => setPkgQuery(e.target.value)}
                    placeholder="Filter 223 recipes (e.g. boost, raylib, grpc)…"
                    className="w-full rounded-[6px] border border-[#d4d4d8] bg-white px-3 py-2 font-mono text-xs text-[#09090b] placeholder:text-[#71717a] focus:border-[#2563eb]"
                  />
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {filteredPackages.length > 0 ? (
                    filteredPackages.map((pkg) => (
                      <button
                        key={pkg}
                        type="button"
                        onClick={() => setSelectedPkg(pkg)}
                        className={`rounded-[5px] border px-2.5 py-1 font-mono text-xs font-medium transition-colors cursor-pointer ${
                          selectedPkg === pkg
                            ? 'border-[#09090b] bg-[#09090b] text-white'
                            : 'border-[#e4e4e7] bg-white text-[#3f3f46] hover:border-[#d4d4d8] hover:text-[#09090b]'
                        }`}
                      >
                        {pkg}
                      </button>
                    ))
                  ) : (
                    <span className="font-mono text-xs text-[#71717a]">
                      No matching recipe found.
                    </span>
                  )}
                </div>

                {BERU_PACKAGE_MAP[selectedPkg] && (
                  <div className="mt-3 border-t border-[#e4e4e7] pt-3 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#09090b]" translate="no">
                        {selectedPkg}
                      </span>
                      <span className="rounded border border-[#e4e4e7] bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#52525b]">
                        {BERU_PACKAGE_MAP[selectedPkg].category}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#3f3f46]">
                      {BERU_PACKAGE_MAP[selectedPkg].summary}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <CopyCode command={`beru add ${selectedPkg}`} />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  href="/products/beru-index"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:underline"
                >
                  <span>Browse all 223 recipes</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <span className="font-mono text-xs text-[#71717a]" translate="no">
                  recipe.toml · git-backed
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
