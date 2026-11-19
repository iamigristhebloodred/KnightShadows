import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import PreFooterCTA from '@/components/PreFooterCTA';
import Footer from '@/components/Footer';
import { ArrowRightIcon, ExternalLinkIcon, GitHubIcon, KnightLogo } from '@/components/Icons';
import { CONTRIBUTORS, ORG_INFO, PRODUCTS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Organization — KNIGHTSHADOWS',
  description:
    'KnightShadows is an open-source software organization building high-performance, local-first developer tools in Rust.',
};

const PRINCIPLES = [
  {
    code: '01',
    title: 'Performance by Default',
    body: 'Compiled to native Rust binaries without runtime overhead, turning multi-minute build setup and document tasks into sub-second workflows.',
  },
  {
    code: '02',
    title: 'Deterministic & Reproducible',
    body: 'Whether locking C++ dependencies with PubGrub SAT proofs or isolating compiler ABIs cryptographically, outputs remain predictable across machines.',
  },
  {
    code: '03',
    title: 'Local-First & Zero Telemetry',
    body: 'Developer tools should run reliably offline and never upload source code or personal documents to third-party servers.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#070c14] text-white">
      <Navbar />
      <main className="pt-[104px] sm:pt-[116px] lg:pt-[128px]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#0e1824] pb-16 pt-12 lg:pb-24 lg:pt-16 border-b border-[#1c2d3f]">
          <div className="pointer-events-none absolute inset-0 ks-grid-pattern opacity-40" />
          <div className="ks-container relative z-10 max-w-4xl">
            <div className="flex items-center gap-2 font-mono text-xs text-[#64748b]">
              <Link href="/" className="hover:text-[#38bdf8]">Home</Link>
              <span>/</span>
              <span className="font-semibold text-white">Organization</span>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <KnightLogo className="h-12 w-12 shrink-0 text-[#38bdf8]" />
              <span className="ks-subtitle">KNIGHTSHADOWS · {ORG_INFO.location}</span>
            </div>

            <h1 className="mt-5 font-heading text-4xl sm:text-6xl font-bold tracking-tight text-white">
              High-performance developer tooling, built in the open.
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-[#93c5fd]">
              KnightShadows is an open-source engineering organization building modern, fast, and reliable systems tools in Rust. Our work focuses on eliminating legacy friction in C++ dependency management and delivering private, terminal-native utilities.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={ORG_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="ks-btn bg-[#38bdf8] text-[#030b14] font-bold text-xs uppercase tracking-wider hover:bg-[#7dd3fc] shadow-[0_0_18px_rgba(56,189,248,0.28)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>github.com/KnightShadows</span>
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Engineering Principles */}
        <section className="py-16 lg:py-24 bg-[#070c14]">
          <div className="ks-container">
            <span className="ks-subtitle">How We Build</span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-white">
              Core Engineering Principles
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.code}
                  className="ks-card rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-7 shadow-sm"
                >
                  <span className="font-mono text-xs font-bold text-[#38bdf8]">{item.code}</span>
                  <h3 className="mt-3 font-heading text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#93c5fd]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Organization Members */}
        <section id="contributors" className="bg-[#0e1824] py-16 lg:py-24 border-y border-[#1c2d3f]">
          <div className="ks-container">
            <span className="ks-subtitle">People Behind KnightShadows</span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-white">
              Organization Members
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {CONTRIBUTORS.map((member) => {
                const isLeadership = member.title === 'Founder' || member.title === 'Co-Founder';
                return (
                  <div
                    key={member.name}
                    className="ks-card group flex flex-col justify-between rounded-[14px] border border-[#1c2d3f] bg-[#070c14] p-6 shadow-sm hover:border-[#38bdf8]/60 hover:bg-[#132030]"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-[#1c2d3f] bg-[#04070c] font-mono text-sm font-bold text-[#38bdf8] shadow-inner">
                        {member.initials}
                      </div>
                      <h3 className="mt-4 font-heading text-xl font-bold text-white group-hover:text-[#38bdf8] transition-colors">
                        {member.name}
                      </h3>
                      <div className="mt-1.5">
                        <span
                          className={`inline-block rounded-[4px] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                            isLeadership
                              ? 'bg-[#38bdf8]/15 border border-[#38bdf8]/40 text-[#38bdf8]'
                              : 'bg-[#132030] border border-[#1c2d3f] text-[#93c5fd]'
                          }`}
                        >
                          {member.title}
                        </span>
                      </div>
                      {member.tenure && (
                        <div className="mt-3 flex items-center gap-2 font-mono text-[11px] font-medium text-[#93c5fd]">
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              member.active
                                ? 'bg-[#34d399] shadow-[0_0_8px_#34d399]'
                                : 'bg-[#475569]'
                            }`}
                          />
                          <span>{member.tenure}</span>
                        </div>
                      )}
                    </div>
                    <p className="mt-4 border-t border-[#1c2d3f] pt-3 text-xs leading-relaxed text-[#64748b]">
                      {member.focus}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Product Directory */}
        <section className="bg-[#070c14] py-16 lg:py-24">
          <div className="ks-container">
            <span className="ks-subtitle">Repositories</span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-white">
              Open-Source Products
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="ks-card flex flex-col justify-between rounded-[14px] border border-[#1c2d3f] bg-[#0e1824] p-7 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold uppercase text-[#64748b]">
                        {product.category}
                      </span>
                      <span className="rounded bg-[#38bdf8] px-2 py-0.5 font-mono text-[11px] font-bold text-[#030b14]">
                        {product.version}
                      </span>
                    </div>
                    <h3 className="mt-3 font-heading text-2xl font-bold text-white">{product.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#93c5fd]">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#1c2d3f] pt-4">
                    <Link
                      href={product.href}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#38bdf8] hover:underline"
                    >
                      <span>Product details</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={product.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs font-semibold text-[#64748b] hover:text-white"
                    >
                      GitHub ↗
                    </a>
                  </div>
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