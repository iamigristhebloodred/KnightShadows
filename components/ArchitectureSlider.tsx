'use client';

import { useState } from 'react';
import { ArrowRightIcon, BeruIcon, IndexIcon, TuipdfIcon } from './Icons';

const PILLARS = [
  {
    id: 'solver',
    badge: 'Beru · PubGrub SAT',
    title: 'Mathematical conflict resolution with human-readable proofs.',
    summary:
      'Instead of failing silently or dumping opaque CMake linker errors, Beru runs the PubGrub SAT algorithm over version ranges and prints a step-by-step logical proof whenever two dependencies diverge.',
    highlight: 'Beru.lock pins exact semver resolutions & commit SHAs across Linux, macOS, and Windows.',
    codeTitle: 'Deterministic Lockfile & Graph',
    code: `$ beru tree
my-engine v0.1.0
├── fmt v11.0.2 (registry)
└── spdlog v1.14.1 (registry)
    └── fmt v11.0.2 (*)`,
    icon: 'beru',
  },
  {
    id: 'privacy',
    badge: 'tuipdf · Pure Rust',
    title: 'Production-grade document optimization that never leaves your machine.',
    summary:
      'Built entirely in Rust with lopdf, image, flate2, and rayon—with zero C library dependencies. Images are classified by color space (RGB, CMYK, Grayscale, ICCBased) while vectors and fonts remain untouched.',
    highlight: '100% offline, zero telemetry, and tailored Low / Medium / High compression presets.',
    codeTitle: 'Color-Space-Aware Pipeline',
    code: `Parse (lopdf) -> Classify Stream -> Detect ColorSpace
-> Decompress (flate2) -> Re-encode (rayon) -> Write PDF`,
    icon: 'tuipdf',
  },
  {
    id: 'abi',
    badge: 'beru_index + AbiProfile',
    title: 'Cryptographic ABI isolation backed by 223+ declarative C++ recipes.',
    summary:
      'Every compiled dependency lives under an isolated SHA keyed by compiler, version, standard library, OS, target arch, build type, and C++ standard—eliminating stale-header and ABI mismatch bugs permanently.',
    highlight: 'Shallow-cloned ~/.beru/index enables hermetic --offline builds in air-gapped CI.',
    codeTitle: 'Global ABI Cache Key',
    code: `~/.beru/cache/builds/
  └── clang18-libcxx-x86_64-linux-cxx20-release-9a4f2c/
      ├── include/   └── libfmt.a`,
    icon: 'index',
  },
];

export default function ArchitectureSlider() {
  const [active, setActive] = useState(0);
  const current = PILLARS[active];

  return (
    <section className="relative bg-[#070c14] pb-20 lg:pb-28 text-white border-t border-[#1c2d3f]">
      <div className="ks-container pt-14 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center space-y-3">
          <span className="ks-subtitle">Engineering Principles</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Tried, tested, and deterministic.
          </h2>
          <p className="text-base sm:text-lg text-[#93c5fd]">
            Every KnightShadows tool shares the same high-performance systems engineering DNA.
          </p>
        </div>

        {/* Selector Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {PILLARS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(idx)}
              className={`rounded-[6px] border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                active === idx
                  ? 'border-[#38bdf8] bg-[#38bdf8] text-[#030b14]'
                  : 'border-[#1c2d3f] bg-[#0e1824] text-[#93c5fd] hover:border-[#2d4560] hover:text-white'
              }`}
            >
              0{idx + 1} · {item.badge}
            </button>
          ))}
        </div>

        {/* Notched Architecture Card */}
        <div className="relative mx-auto mt-10 max-w-[1060px] rounded-[16px] border border-[#1c2d3f] bg-[#0e1824] p-7 sm:p-12 lg:p-16 shadow-2xl">
          {/* Top-right Notched Corner Badge */}
          <div className="absolute right-0 top-0 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-bl-[14px] border-b border-l border-[#1c2d3f] bg-[#04070c] text-[#38bdf8]">
            {current.icon === 'beru' && <BeruIcon className="h-7 w-7" />}
            {current.icon === 'tuipdf' && <TuipdfIcon className="h-7 w-7" />}
            {current.icon === 'index' && <IndexIcon className="h-7 w-7" />}
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="min-w-0 lg:col-span-7 space-y-5 pr-8 lg:pr-0">
              <span className="inline-block rounded bg-[#04070c] border border-[#1c2d3f] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                {current.badge}
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold leading-snug text-white">
                {current.title}
              </h3>
              <p className="text-base leading-relaxed text-[#93c5fd]">
                {current.summary}
              </p>
              <p className="border-l-4 border-[#38bdf8] pl-4 text-sm font-semibold text-white">
                {current.highlight}
              </p>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-[10px] border border-[#1c2d3f] bg-[#04070c] p-5 text-white shadow-inner">
                <div className="mb-3 flex items-center justify-between border-b border-[#1c2d3f] pb-2.5">
                  <span className="font-mono text-xs font-bold text-[#38bdf8]">
                    {current.codeTitle}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748b]">
                    Rust Engine
                  </span>
                </div>
                <pre className="overflow-x-auto ks-no-scrollbar font-mono text-xs leading-relaxed text-[#93c5fd]">
                  {current.code}
                </pre>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono text-xs text-[#64748b]">
                  Pillar 0{active + 1} / 0{PILLARS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActive((active + 1) % PILLARS.length)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8] hover:underline cursor-pointer"
                >
                  <span>Next Pillar</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}