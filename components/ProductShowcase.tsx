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
  const [pkgQuery, setPkgQuery] = useState('');
  const [selectedPkg, setSelectedPkg] = useState('fmt');

  const filteredPackages = useMemo(() => {
    const q = pkgQuery.trim().toLowerCase();
    const list = q
      ? BERU_INDEX_PACKAGES.filter((name) => name.toLowerCase().includes(q))
      : ['fmt', 'spdlog', 'nlohmann-json', 'boost', 'eigen', 'raylib', 'grpc', 'openssl', 'sqlite3', 'catch2', 'imgui', 'vulkan'];
    return list.slice(0, 12);
  }, [pkgQuery]);

  return (
    <section id="products" className="py-20 lg:py-28 bg-[#070c14] text-white border-t border-[#1c2d3f]">
      <div className="ks-container">
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center space-y-3">
          <span className="ks-subtitle">Product Architecture</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Fast, deterministic, local-first
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#93c5fd]">
            KnightShadows replaces brittle legacy build systems and unverified C++ scripts with single-binary Rust tools engineered for speed, reproducibility, and privacy.
          </p>
        </div>

        {/* Flagship Showcase Card: BERU */}
        <div className="overflow-hidden rounded-[16px] border border-[#1c2d3f] bg-[#0e1824] text-white shadow-2xl">
          {/* Subtle Top Accent Strip with Hatch Texture */}
          <div className="relative h-12 sm:h-14 w-full astral-hatch-subtle border-b border-[#1c2d3f]" />

          <div className="px-6 pb-10 pt-4 sm:px-10 lg:px-14 lg:pb-14">
            {/* Flagship Product Header */}
            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-[12px] border border-[#1c2d3f] bg-[#04070c] text-[#38bdf8] shadow-md">
                <BeruIcon className="h-7 w-7" />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#38bdf8]">Beru</span>
                <span className="rounded bg-[#38bdf8] px-2 py-0.5 font-mono text-[11px] font-bold text-[#030b14]">
                  v0.6.2
                </span>
                <span className="rounded bg-[#132030] border border-[#1c2d3f] px-2 py-0.5 font-mono text-[11px] font-bold text-[#93c5fd]">
                  MIT / Apache-2.0
                </span>
              </div>

              <h3 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Under the hood of the Beru Engine
              </h3>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#93c5fd]">
                From mathematical PubGrub SAT dependency proofs to cryptographic ABI isolation, explore how Beru resolves, caches, and builds complex C++ graphs deterministically.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/products/beru"
                  className="ks-btn bg-[#38bdf8] text-[#030b14] hover:bg-[#7dd3fc] shadow-[0_0_16px_rgba(56,189,248,0.25)] font-bold"
                >
                  <span>Learn more</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/docs/beru"
                  className="ks-btn border border-[#1c2d3f] bg-[#0c1320] text-[#93c5fd] hover:bg-[#101b2a] hover:text-white hover:border-[#38bdf8]/50"
                >
                  <span>Read Docs</span>
                </Link>
                <a
                  href="https://github.com/KnightShadows/beru"
                  target="_blank"
                  rel="noreferrer"
                  className="ks-btn border border-[#1c2d3f] bg-[#0c1320] text-[#93c5fd] hover:bg-[#101b2a] hover:text-white hover:border-[#38bdf8]/50"
                >
                  <span>KnightShadows/beru</span>
                  <ExternalLinkIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Interactive Workbench Panel */}
            <div className="mx-auto mt-12 max-w-[1060px] rounded-[12px] border border-[#1c2d3f] bg-[#04070c] p-5 sm:p-8 lg:p-10">
              <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#1c2d3f] pb-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-heading text-base sm:text-lg font-bold text-white">
                    Inside the Beru Engine
                  </p>
                  <p className="text-xs sm:text-sm text-[#64748b]">
                    Deterministic resolution, ABI isolation, and zero-friction developer ergonomics.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 rounded-[6px] bg-[#070c14] p-1 border border-[#1c2d3f]">
                  {[
                    { id: 'matrix', label: 'Comparison' },
                    { id: 'manifest', label: 'Beru.toml & Script' },
                    { id: 'setup', label: 'beru setup' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setBeruTab(tab.id as 'matrix' | 'manifest' | 'setup')}
                      className={`rounded-[4px] px-3 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                        beruTab === tab.id
                          ? 'bg-[#38bdf8] text-[#030b14]'
                          : 'text-[#93c5fd] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {beruTab === 'matrix' && (
                <div className="overflow-x-auto ks-no-scrollbar">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#1c2d3f] text-xs font-mono uppercase tracking-wider text-[#64748b]">
                        <th className="py-3 pr-4">Capability</th>
                        <th className="py-3 px-3">CMake FetchContent</th>
                        <th className="py-3 px-3">Conan 2.0</th>
                        <th className="py-3 px-3">vcpkg</th>
                        <th className="py-3 pl-3 text-[#38bdf8]">Beru</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1c2d3f]/60">
                      {BERU_COMPARISON.map((row) => (
                        <tr key={row.capability} className="hover:bg-[#0e1824]">
                          <td className="py-3.5 pr-4 font-medium text-white">{row.capability}</td>
                          <td className="py-3.5 px-3 font-mono text-xs text-[#64748b]">{row.cmake}</td>
                          <td className="py-3.5 px-3 font-mono text-xs text-[#93c5fd]">{row.conan}</td>
                          <td className="py-3.5 px-3 font-mono text-xs text-[#93c5fd]">{row.vcpkg}</td>
                          <td className="py-3.5 pl-3 font-mono text-xs font-bold text-[#34d399]">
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
                  <div className="rounded-[8px] border border-[#1c2d3f] bg-[#070c14] p-4 sm:p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                        Beru.toml — Declarative Manifest
                      </span>
                      <span className="font-mono text-[11px] text-[#93c5fd]">C++20</span>
                    </div>
                    <pre className="overflow-x-auto ks-no-scrollbar font-mono text-xs leading-relaxed text-[#93c5fd]">
{`[package]
name = "my-engine"
version = "0.1.0"
cxx_standard = "c++20"

[dependencies]
fmt = "11.0.2"
spdlog = "1.14.1"

[profile.release]
opt-level = 3
lto = true`}
                    </pre>
                  </div>

                  <div className="rounded-[8px] border border-[#1c2d3f] bg-[#070c14] p-4 sm:p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                        script.cpp — Zero-Ceremony Run
                      </span>
                      <span className="font-mono text-[11px] text-[#64748b]">$ beru run script.cpp</span>
                    </div>
                    <pre className="overflow-x-auto ks-no-scrollbar font-mono text-xs leading-relaxed text-[#93c5fd]">
{`// /// beru
// [dependencies]
// fmt = "11.0.2"
// ///

#include <fmt/core.h>

int main() {
    fmt::print("Hello from zero-ceremony Beru!\\n");
    return 0;
}`}
                    </pre>
                  </div>
                </div>
              )}

              {beruTab === 'setup' && (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-[8px] border border-[#1c2d3f] bg-[#070c14] p-4 sm:p-5">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                      $ beru setup
                    </span>
                    <pre className="mt-3 overflow-x-auto ks-no-scrollbar font-mono text-xs leading-relaxed text-[#93c5fd]">
{`=== Beru Environment & Toolchain Setup ===

  git             [OK]     git version 2.43.0
  cmake           [OK]     cmake version 3.28.3 (>= 3.20)
  C++ compiler    [OK]     clang version 18.1.3
  ninja           [OK]     ninja 1.11.1
  PATH            [OK]     ~/.beru/bin is in PATH

Success: All prerequisites are met!`}
                    </pre>
                  </div>
                  <div className="flex flex-col justify-between rounded-[8px] border border-[#1c2d3f] bg-[#070c14] p-4 sm:p-5">
                    <div>
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                        Cryptographic ABI Isolation
                      </span>
                      <p className="mt-2 text-sm leading-relaxed text-[#93c5fd]">
                        Dependencies compile once and cache globally under <code className="text-[#38bdf8]">~/.beru/cache/builds/&lt;abi-hash&gt;/</code>. Every hash encodes compiler, version, stdlib, architecture, OS, build type, C++ standard, and feature flags.
                      </p>
                    </div>
                    <div className="mt-4">
                      <CopyCode command="beru new my-engine --type executable --cxx-std c++20" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product 2 & 3 Grid: tuipdf & beru_index */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* TUIPDF Card */}
          <article className="ks-card min-w-0 flex flex-col justify-between rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-6 sm:p-10 shadow-lg">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#1c2d3f] bg-[#04070c] text-[#38bdf8]">
                    <TuipdfIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-xl font-bold text-white">tuipdf</span>
                      <span className="rounded bg-[#132030] border border-[#1c2d3f] px-2 py-0.5 font-mono text-[11px] font-bold text-[#38bdf8]">
                        v0.1.1
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#64748b]">Pure Rust · MPL-2.0</span>
                  </div>
                </div>
                <a
                  href="https://github.com/KnightShadows/tuipdf"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="tuipdf repository on GitHub"
                  className="inline-flex items-center gap-1 rounded-[6px] border border-[#1c2d3f] bg-[#0c1320] px-3 py-1.5 font-mono text-xs font-semibold text-[#93c5fd] hover:border-[#38bdf8] hover:text-white"
                >
                  <span>GitHub</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-bold text-white sm:text-3xl">
                Terminal-native PDF toolkit
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#93c5fd]">
                Compress and manage PDFs locally inside a responsive keyboard-driven TUI. Zero cloud uploads, zero C dependencies, and full CMYK / ICCBased color fidelity.
              </p>

              {/* Interactive Compression Profile Selector */}
              <div className="mt-6 rounded-[10px] border border-[#1c2d3f] bg-[#04070c] p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                    Compression Tiers
                  </span>
                  <div className="flex gap-1.5">
                    {TUIPDF_TIERS.map((tier, idx) => (
                      <button
                        key={tier.name}
                        type="button"
                        onClick={() => setSelectedTier(idx)}
                        className={`rounded-[4px] px-2.5 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                          selectedTier === idx
                            ? 'bg-[#38bdf8] text-[#030b14]'
                            : 'bg-[#0e1824] text-[#93c5fd] hover:text-white'
                        }`}
                      >
                        {tier.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Simulated ratatui Terminal Pane */}
                <div className="rounded-[8px] border border-[#1c2d3f] bg-[#070c14] p-3.5 font-mono text-xs text-white">
                  <div className="flex items-center justify-between border-b border-[#1c2d3f] pb-2 text-[11px]">
                    <span className="font-bold text-[#38bdf8]">tuipdf v0.1.1</span>
                    <span className="text-[#64748b]">[Enter] cycle · [q] quit</span>
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748b]">Profile</span>
                      <span className="font-bold text-[#38bdf8]">
                        {TUIPDF_TIERS[selectedTier].name} ({TUIPDF_TIERS[selectedTier].quality})
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748b]">ColorSpace</span>
                      <span className="text-white">RGB · CMYK · ICCBased ✓</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#64748b]">Vectors &amp; Fonts</span>
                      <span className="text-[#34d399]">Preserved untouched</span>
                    </div>
                  </div>
                  <p className="mt-2.5 border-t border-[#1c2d3f] pt-2 font-sans text-xs leading-relaxed text-[#93c5fd]">
                    {TUIPDF_TIERS[selectedTier].note}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {TUIPDF_PIPELINE.map((stage) => (
                    <span
                      key={stage.step}
                      className="rounded-[4px] border border-[#1c2d3f] bg-[#0c1320] px-2 py-1 font-mono text-[11px] font-medium text-[#93c5fd]"
                    >
                      {stage.step} {stage.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <CopyCode command="cargo install tuipdf" />
              <div className="flex items-center justify-between">
                <Link
                  href="/products/tuipdf"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#38bdf8] hover:underline"
                >
                  <span>Explore tuipdf architecture</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <span className="font-mono text-xs text-[#64748b]">ratatui · lopdf · rayon</span>
              </div>
            </div>
          </article>

          {/* BERU_INDEX Card */}
          <article className="ks-card min-w-0 flex flex-col justify-between rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-6 sm:p-10 shadow-lg">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#1c2d3f] bg-[#04070c] text-[#38bdf8]">
                    <IndexIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-xl font-bold text-white">beru_index</span>
                      <span className="rounded bg-[#38bdf8] px-2 py-0.5 font-mono text-[11px] font-bold text-[#030b14]">
                        223 Recipes
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#64748b]">TOML Registry · Apache-2.0</span>
                  </div>
                </div>
                <a
                  href="https://github.com/KnightShadows/beru_index"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="beru_index repository on GitHub"
                  className="inline-flex items-center gap-1 rounded-[6px] border border-[#1c2d3f] bg-[#0c1320] px-3 py-1.5 font-mono text-xs font-semibold text-[#93c5fd] hover:border-[#38bdf8] hover:text-white"
                >
                  <span>GitHub</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              <h3 className="mt-6 font-heading text-2xl font-bold text-white sm:text-3xl">
                Global C++ package registry
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#93c5fd]">
                Decentralized Git-backed recipe index hosting 223+ C and C++ libraries. Shallow-cloned to <code className="font-mono text-sm font-semibold text-[#38bdf8]">~/.beru/index</code> for instant offline resolution.
              </p>

              {/* Live Mini Package Filter */}
              <div className="mt-6 rounded-[10px] border border-[#1c2d3f] bg-[#04070c] p-4">
                <div className="flex items-center gap-2">
                  <input
                    type="search"
                    value={pkgQuery}
                    onChange={(e) => setPkgQuery(e.target.value)}
                    placeholder="Filter 223 recipes (e.g. boost, raylib, grpc)..."
                    aria-label="Filter beru_index packages"
                    className="w-full rounded-[6px] border border-[#1c2d3f] bg-[#070c14] px-3 py-2 font-mono text-xs text-white placeholder:text-[#64748b] focus:border-[#38bdf8]"
                  />
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {filteredPackages.length > 0 ? (
                    filteredPackages.map((pkg) => (
                      <button
                        key={pkg}
                        type="button"
                        onClick={() => setSelectedPkg(pkg)}
                        className={`rounded-[4px] border px-2.5 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                          selectedPkg === pkg
                            ? 'border-[#38bdf8] bg-[#38bdf8] text-[#030b14]'
                            : 'border-[#1c2d3f] bg-[#070c14] text-[#93c5fd] hover:border-[#2d4560] hover:text-white'
                        }`}
                      >
                        {pkg}
                      </button>
                    ))
                  ) : (
                    <span className="font-mono text-xs text-[#64748b]">
                      No matching recipe found.
                    </span>
                  )}
                </div>

                {BERU_PACKAGE_MAP[selectedPkg] && (
                  <p className="mt-3 border-t border-[#1c2d3f] pt-2.5 text-xs leading-relaxed text-[#93c5fd]">
                    <span className="font-mono font-bold text-[#38bdf8]">
                      {selectedPkg}:
                    </span>{' '}
                    {BERU_PACKAGE_MAP[selectedPkg].summary}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <CopyCode command={`beru add ${selectedPkg}`} />
              <div className="flex items-center justify-between">
                <Link
                  href="/products/beru-index"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#38bdf8] hover:underline"
                >
                  <span>Browse all 223 recipes</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <span className="font-mono text-xs text-[#64748b]">recipe.toml · git-backed</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}