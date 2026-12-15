'use client';

import { useState } from 'react';
import { ArrowRightIcon, BeruIcon, IndexIcon, TuipdfIcon } from './Icons';

const PILLARS = [
  {
    id: 'solver',
    badge: 'PubGrub SAT Solver',
    title: 'Mathematical conflict resolution with human-readable proofs.',
    summary:
      'Instead of failing silently or dumping opaque CMake linker errors, Beru runs the PubGrub SAT algorithm over version ranges and prints a step-by-step logical proof whenever two dependencies diverge.',
    highlight: 'Beru.lock pins exact semver resolutions & commit SHAs across Linux, macOS, and Windows.',
    diagram: [
      { node: 'Beru.toml', sub: 'Constraints' },
      { node: 'PubGrub SAT', sub: 'Conflict proof', highlight: true },
      { node: 'Beru.lock', sub: 'Pinned graph' },
    ],
    codeTitle: 'Deterministic lockfile & graph',
    code: `$ beru tree
my-engine v0.1.0
├── fmt v11.0.2 (registry)
└── spdlog v1.14.1 (registry)
    └── fmt v11.0.2 (*)`,
    icon: 'beru',
  },
  {
    id: 'privacy',
    badge: 'Pure-Rust PDF Pipeline',
    title: 'Document optimization that never leaves your machine.',
    summary:
      'Built entirely in Rust with lopdf, image, flate2, and rayon—with zero C library dependencies. Images are classified by color space (RGB, CMYK, Grayscale, ICCBased) while vectors and fonts remain untouched.',
    highlight: '100% offline, zero telemetry, and tailored Low / Medium / High compression presets.',
    diagram: [
      { node: 'PDF streams', sub: 'lopdf parse' },
      { node: 'ColorSpace + rayon', sub: 'Parallel encode', highlight: true },
      { node: 'Compact PDF', sub: 'Vectors intact' },
    ],
    codeTitle: 'Color-space-aware pipeline',
    code: `Parse (lopdf) -> Classify Stream -> Detect ColorSpace
-> Decompress (flate2) -> Re-encode (rayon) -> Write PDF`,
    icon: 'tuipdf',
  },
  {
    id: 'abi',
    badge: 'Cryptographic ABI Cache',
    title: 'Isolated compiler ABIs backed by 223+ declarative recipes.',
    summary:
      'Every compiled dependency lives under an isolated SHA keyed by compiler, version, standard library, OS, target arch, build type, and C++ standard—eliminating stale-header and ABI mismatch bugs permanently.',
    highlight: 'Shallow-cloned ~/.beru/index enables hermetic --offline builds in air-gapped CI.',
    diagram: [
      { node: '~/.beru/index', sub: '223+ recipes' },
      { node: 'AbiProfile SHA', sub: 'Compiler key', highlight: true },
      { node: '~/.beru/cache', sub: 'Isolated libs' },
    ],
    codeTitle: 'Global ABI cache key',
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
    <section className="bg-[#f4f4f5] py-20 lg:py-24 text-[#09090b] border-y border-[#e4e4e7]">
      <div className="ks-container">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-[#09090b]">
              Built for predictable systems
            </h2>
          </div>
          <p className="max-w-md text-base text-[#52525b]">
            Every KnightShadows tool pairs deterministic algorithms with zero-runtime native Rust binaries.
          </p>
        </div>

        {/* Clean Tab Bar */}
        <div
          role="tablist"
          aria-label="Engineering pillars"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PILLARS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active === idx}
              onClick={() => setActive(idx)}
              className={`min-h-[40px] rounded-[7px] border px-4 py-2 font-mono text-xs font-medium transition-colors cursor-pointer ${
                active === idx
                  ? 'border-[#09090b] bg-[#09090b] text-white'
                  : 'border-[#d4d4d8] bg-white text-[#3f3f46] hover:border-[#a1a1aa] hover:text-[#09090b]'
              }`}
            >
              {item.badge}
            </button>
          ))}
        </div>

        {/* Architecture Panel */}
        <div className="mt-6 rounded-[12px] border border-[#e4e4e7] bg-white p-6 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="min-w-0 lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#2563eb]">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-[#eff6ff] text-[#2563eb]">
                  {current.icon === 'beru' && <BeruIcon className="h-3.5 w-3.5" />}
                  {current.icon === 'tuipdf' && <TuipdfIcon className="h-3.5 w-3.5" />}
                  {current.icon === 'index' && <IndexIcon className="h-3.5 w-3.5" />}
                </span>
                <span>{current.badge}</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-semibold leading-snug text-[#09090b]">
                {current.title}
              </h3>
              <p className="text-base leading-relaxed text-[#3f3f46]">{current.summary}</p>
              <p className="border-l-2 border-[#09090b] pl-4 text-sm font-medium leading-relaxed text-[#09090b]">
                {current.highlight}
              </p>
            </div>

            <div className="min-w-0 lg:col-span-6 space-y-4">
              {/* Data-flow Sequence */}
              <div className="grid grid-cols-3 gap-2.5">
                {current.diagram.map((step) => (
                  <div
                    key={step.node}
                    className={`rounded-[8px] border px-3 py-2.5 text-center ${
                      step.highlight
                        ? 'border-[#2563eb]/40 bg-[#eff6ff]'
                        : 'border-[#e4e4e7] bg-[#fafafa]'
                    }`}
                  >
                    <div
                      className={`truncate font-mono text-xs font-semibold ${
                        step.highlight ? 'text-[#1d4ed8]' : 'text-[#09090b]'
                      }`}
                      translate="no"
                    >
                      {step.node}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-[#52525b]">{step.sub}</div>
                  </div>
                ))}
              </div>

              {/* Code / CLI Preview */}
              <div className="ks-terminal p-5">
                <div className="mb-3 flex items-center justify-between border-b border-[#27272a] pb-2.5">
                  <span className="font-mono text-xs font-medium text-[#60a5fa]">
                    {current.codeTitle}
                  </span>
                  <span className="font-mono text-[11px] text-[#a1a1aa]">Rust Engine</span>
                </div>
                <pre className="overflow-x-auto ks-no-scrollbar font-mono text-xs leading-relaxed text-[#e4e4e7]">
                  <code translate="no">{current.code}</code>
                </pre>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="font-mono text-xs text-[#71717a] tabular-nums">
                  Pillar {active + 1} of {PILLARS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActive((active + 1) % PILLARS.length)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-semibold text-[#2563eb] hover:underline cursor-pointer"
                >
                  <span>Next pillar</span>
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
