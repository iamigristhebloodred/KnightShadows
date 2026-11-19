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
    <div className="min-h-screen bg-[#070c14] text-white">
      <Navbar />
      <main className="pt-[104px] sm:pt-[116px] lg:pt-[128px]">
        {/* Hero Masthead */}
        <section className="relative overflow-hidden bg-[#0c1320] pb-16 pt-12 lg:pb-24 lg:pt-16 border-b border-[#1c2d3f]">
          <div className="pointer-events-none absolute inset-0 ks-grid-pattern opacity-40" />
          <div className="ks-container relative z-10">
            <div className="flex items-center gap-2 font-mono text-xs text-[#64748b]">
              <Link href="/" className="hover:text-[#38bdf8]">Home</Link>
              <span>/</span>
              <span className="text-white font-semibold">Beru</span>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-3 rounded-[8px] border border-[#1c2d3f] bg-[#0e1824] px-3.5 py-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[5px] bg-[#132030] text-[#38bdf8]">
                    <BeruIcon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                    {beru.version} · {beru.language} · {beru.license}
                  </span>
                </div>

                <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight text-white">
                  Declarative C++ package management &amp; orchestration
                </h1>

                <p className="text-lg leading-relaxed text-[#93c5fd]">
                  {beru.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/docs/beru"
                    className="ks-btn-cyan"
                  >
                    <span>Read Full Docs</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/products/beru-index"
                    className="ks-btn-ghost"
                  >
                    <span>Browse 223+ Recipes</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <a
                    href={beru.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ks-btn-ghost"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View Repository</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4 rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-6 shadow-xl">
                <h2 className="font-heading text-lg font-bold text-white">Quick Installation</h2>
                {beru.installCommands.map((item) => (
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

        {/* Core Architecture Highlights */}
        <section className="py-16 lg:py-24 bg-[#070c14]">
          <div className="ks-container">
            <div className="max-w-2xl space-y-2">
              <span className="ks-subtitle">Why Beru</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
                Ergonomics of Cargo &amp; uv, built natively for C++
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {beru.highlights.map((item, idx) => (
                <div
                  key={item}
                  className="rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-6 shadow-sm hover:border-[#2d4560] transition-colors"
                >
                  <span className="font-mono text-xs font-bold text-[#38bdf8]">0{idx + 1}</span>
                  <p className="mt-3 text-base font-medium leading-relaxed text-[#93c5fd]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Manifest + Ad-Hoc Script + Workspaces */}
        <section className="bg-[#0c1320] py-16 lg:py-24 text-white border-y border-[#1c2d3f]">
          <div className="ks-container space-y-10">
            <div className="space-y-2">
              <span className="ks-subtitle">Workflows</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
                Zero-ceremony scripts to multi-target monorepos
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-6">
                <div className="font-mono text-xs font-bold uppercase text-[#38bdf8]">1. Project Manifest</div>
                <p className="mt-2 text-sm text-[#64748b]">Readable declarative configuration replacing boilerplate CMake.</p>
                <pre className="mt-4 overflow-x-auto rounded-[8px] border border-[#1c2d3f] bg-[#04070c] p-4 font-mono text-xs text-[#cbd5e1]">
{`[package]
name = "my-engine"
version = "0.1.0"
cxx_standard = "c++20"

[dependencies]
fmt = "11.0.2"
spdlog = "1.14.1"`}
                </pre>
              </div>

              <div className="rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-6">
                <div className="font-mono text-xs font-bold uppercase text-[#38bdf8]">2. Ad-Hoc Single File</div>
                <p className="mt-2 text-sm text-[#64748b]">Execute C++ utilities directly with inline dependency metadata.</p>
                <pre className="mt-4 overflow-x-auto rounded-[8px] border border-[#1c2d3f] bg-[#04070c] p-4 font-mono text-xs text-[#cbd5e1]">
{`// /// beru
// [dependencies]
// fmt = "11.0.2"
// ///

#include <fmt/core.h>
int main() {
  fmt::print("Hello Beru!\\n");
}`}
                </pre>
              </div>

              <div className="rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-6">
                <div className="font-mono text-xs font-bold uppercase text-[#38bdf8]">3. Monorepo Workspaces</div>
                <p className="mt-2 text-sm text-[#64748b]">Unified lockfile &amp; dependency graph across libraries and apps.</p>
                <pre className="mt-4 overflow-x-auto rounded-[8px] border border-[#1c2d3f] bg-[#04070c] p-4 font-mono text-xs text-[#cbd5e1]">
{`[workspace]
members = [
  "libs/math",
  "libs/physics",
  "apps/game"
]`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* CLI Cheatsheet & Comparison */}
        <section className="py-16 lg:py-24 bg-[#070c14]">
          <div className="ks-container space-y-16">
            <div>
              <span className="ks-subtitle">CLI Reference</span>
              <h2 className="mt-2 font-heading text-3xl font-bold text-white">Command Cheatsheet</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {BERU_COMMANDS.map((item) => (
                  <div
                    key={item.cmd}
                    className="rounded-[12px] border border-[#1c2d3f] bg-[#0e1824] p-4 hover:border-[#2d4560] transition-colors"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#38bdf8]">
                      {item.category}
                    </span>
                    <div className="mt-1 font-mono text-sm font-bold text-white">{item.cmd}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#64748b]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="ks-subtitle">Ecosystem Matrix</span>
              <h2 className="mt-2 font-heading text-3xl font-bold text-white">How Beru compares</h2>
              <div className="mt-6 overflow-x-auto rounded-[14px] border border-[#1c2d3f] bg-[#0e1824]">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-[#04070c] border-b border-[#1c2d3f] font-mono text-xs uppercase tracking-wider text-[#64748b]">
                    <tr>
                      <th className="p-4">Capability</th>
                      <th className="p-4">CMake FetchContent</th>
                      <th className="p-4">Conan 2.0</th>
                      <th className="p-4">vcpkg</th>
                      <th className="p-4 text-[#38bdf8]">Beru</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1c2d3f]">
                    {BERU_COMPARISON.map((row) => (
                      <tr key={row.capability} className="hover:bg-[#132030] transition-colors">
                        <td className="p-4 font-semibold text-white">{row.capability}</td>
                        <td className="p-4 font-mono text-xs text-[#64748b]">{row.cmake}</td>
                        <td className="p-4 font-mono text-xs text-[#93c5fd]">{row.conan}</td>
                        <td className="p-4 font-mono text-xs text-[#93c5fd]">{row.vcpkg}</td>
                        <td className="p-4 font-mono text-xs font-bold text-[#34d399]">✓ {row.beru}</td>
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