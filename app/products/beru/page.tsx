import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import PreFooterCTA from '@/components/PreFooterCTA';
import Footer from '@/components/Footer';
import CopyCode from '@/components/CopyCode';
import { ArrowRightIcon, BeruIcon, ExternalLinkIcon, GitHubIcon } from '@/components/Icons';
import { BERU_COMMANDS, BERU_COMPARISON, PRODUCTS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Beru — Declarative C++ Package Manager | KNIGHTSHADOWS',
  description:
    'Beru is a declarative C++ package manager and build orchestrator written in Rust with PubGrub SAT resolution, cryptographic ABI caching, and CMake preset synthesis.',
};

export default function BeruPage() {
  const beru = PRODUCTS.find((p) => p.id === 'beru')!;

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#09090b]">
      <Navbar />
      <main id="main-content" className="pt-16">
        {/* Hero Masthead */}
        <section className="bg-[#fafafa] pb-16 pt-12 lg:pb-20 lg:pt-16 border-b border-[#e4e4e7]">
          <div className="ks-container">
            <div className="flex items-center gap-2 font-mono text-xs text-[#71717a]">
              <Link href="/" className="hover:text-[#09090b]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#09090b] font-medium" translate="no">
                Beru
              </span>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5 rounded-[7px] border border-[#e4e4e7] bg-white px-3 py-1.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#f4f4f5] text-[#09090b]">
                    <BeruIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-xs font-medium text-[#3f3f46] tabular-nums">
                    {beru.version} · {beru.language} · {beru.license}
                  </span>
                </div>

                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-[-0.03em] text-[#09090b]">
                  Declarative C++ package management
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[#3f3f46]">
                  {beru.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Link href="/docs/beru" className="ks-btn-primary">
                    <span>Read Full Docs</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link href="/products/beru-index" className="ks-btn-secondary">
                    <span>Browse 223+ Recipes</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <a href={beru.repoUrl} target="_blank" rel="noreferrer" className="ks-btn-secondary">
                    <GitHubIcon className="h-4 w-4" />
                    <span>View Repository</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="ks-panel lg:col-span-5 space-y-4 p-6">
                <h2 className="font-heading text-lg font-semibold text-[#09090b]">Quick Installation</h2>
                {beru.installCommands.map((item) => (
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

        {/* Core Architecture Highlights */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="ks-container">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090b]">
                Ergonomics of Cargo and uv, built natively for C++
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {beru.highlights.map((item, idx) => (
                <div
                  key={item}
                  className="rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] p-6"
                >
                  <span className="font-mono text-xs font-semibold text-[#2563eb] tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="mt-3 text-base font-medium leading-relaxed text-[#09090b]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Manifest + Ad-Hoc Script + Workspaces */}
        <section className="bg-[#f4f4f5] py-16 lg:py-24 text-[#09090b] border-y border-[#e4e4e7]">
          <div className="ks-container space-y-10">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090b]">
                Zero-ceremony scripts to multi-target monorepos
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-[10px] border border-[#e4e4e7] bg-white p-6">
                <div className="font-mono text-xs font-semibold text-[#2563eb]">
                  1. Project Manifest
                </div>
                <p className="mt-2 text-sm text-[#52525b]">
                  Readable declarative configuration replacing boilerplate CMake.
                </p>
                <pre className="mt-4 overflow-x-auto rounded-[7px] border border-[#27272a] bg-[#111113] p-4 font-mono text-xs text-[#e4e4e7]">
                  <code translate="no">{`[package]
name = "my-engine"
version = "0.1.0"
cxx_standard = "c++20"

[dependencies]
fmt = "11.0.2"
spdlog = "1.14.1"`}</code>
                </pre>
              </div>

              <div className="rounded-[10px] border border-[#e4e4e7] bg-white p-6">
                <div className="font-mono text-xs font-semibold text-[#2563eb]">
                  2. Ad-Hoc Single File
                </div>
                <p className="mt-2 text-sm text-[#52525b]">
                  Execute C++ utilities directly with inline dependency metadata.
                </p>
                <pre className="mt-4 overflow-x-auto rounded-[7px] border border-[#27272a] bg-[#111113] p-4 font-mono text-xs text-[#e4e4e7]">
                  <code translate="no">{`// /// beru
// [dependencies]
// fmt = "11.0.2"
// ///

#include <fmt/core.h>
int main() {
  fmt::print("Hello Beru!\\n");
}`}</code>
                </pre>
              </div>

              <div className="rounded-[10px] border border-[#e4e4e7] bg-white p-6">
                <div className="font-mono text-xs font-semibold text-[#2563eb]">
                  3. Monorepo Workspaces
                </div>
                <p className="mt-2 text-sm text-[#52525b]">
                  Unified lockfile &amp; dependency graph across libraries and apps.
                </p>
                <pre className="mt-4 overflow-x-auto rounded-[7px] border border-[#27272a] bg-[#111113] p-4 font-mono text-xs text-[#e4e4e7]">
                  <code translate="no">{`[workspace]
members = [
  "libs/math",
  "libs/physics",
  "apps/game"
]`}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* CLI Cheatsheet & Comparison */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="ks-container space-y-16">
            <div>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#09090b]">
                Command Cheatsheet
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {BERU_COMMANDS.map((item) => (
                  <div
                    key={item.cmd}
                    className="rounded-[9px] border border-[#e4e4e7] bg-[#fafafa] p-4"
                  >
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563eb]">
                      {item.category}
                    </span>
                    <div className="mt-1 font-mono text-sm font-semibold text-[#09090b]" translate="no">
                      {item.cmd}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52525b]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[#09090b]">
                How Beru compares
              </h2>
              <div className="mt-6 overflow-x-auto rounded-[10px] border border-[#e4e4e7] bg-white">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-[#f4f4f5] border-b border-[#e4e4e7] font-mono text-xs text-[#52525b]">
                    <tr>
                      <th className="p-4 font-medium">Capability</th>
                      <th className="p-4 font-medium">CMake FetchContent</th>
                      <th className="p-4 font-medium">Conan 2.0</th>
                      <th className="p-4 font-medium">vcpkg</th>
                      <th className="p-4 font-semibold text-[#09090b]">Beru</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e4e4e7]">
                    {BERU_COMPARISON.map((row) => (
                      <tr key={row.capability} className="hover:bg-[#fafafa] transition-colors">
                        <td className="p-4 font-medium text-[#09090b]">{row.capability}</td>
                        <td className="p-4 font-mono text-xs text-[#71717a]">{row.cmake}</td>
                        <td className="p-4 font-mono text-xs text-[#52525b]">{row.conan}</td>
                        <td className="p-4 font-mono text-xs text-[#52525b]">{row.vcpkg}</td>
                        <td className="p-4 font-mono text-xs font-semibold text-[#15803d]">
                          ✓ {row.beru}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </main>
      <PreFooterCTA />
      <Footer />
    </div>
  );
}
