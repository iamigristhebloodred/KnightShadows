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
    label: 'Performance',
    title: 'Performance by default',
    body: 'Compiled to native Rust binaries without runtime overhead, turning multi-minute build setup and document tasks into sub-second workflows.',
  },
  {
    label: 'Reproducibility',
    title: 'Deterministic & reproducible',
    body: 'Whether locking C++ dependencies with PubGrub SAT proofs or isolating compiler ABIs cryptographically, outputs remain predictable across machines.',
  },
  {
    label: 'Privacy',
    title: 'Local-first & zero telemetry',
    body: 'Developer tools run reliably offline and never upload source code or personal documents to third-party servers.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#09090b]">
      <Navbar />
      <main id="main-content" className="pt-16">
        {/* Hero */}
        <section className="bg-[#fafafa] pb-16 pt-12 lg:pb-20 lg:pt-16 border-b border-[#e4e4e7]">
          <div className="ks-container max-w-4xl">
            <div className="flex items-center gap-2 font-mono text-xs text-[#71717a]">
              <Link href="/" className="hover:text-[#09090b]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#09090b]">Organization</span>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <KnightLogo className="h-10 w-10 shrink-0" />
              <span className="font-mono text-xs font-medium text-[#52525b]">
                KNIGHTSHADOWS · {ORG_INFO.location}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl sm:text-5xl lg:text-[52px] font-semibold tracking-[-0.03em] text-[#09090b]">
              Developer tooling built in the open
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#3f3f46]">
              KnightShadows is an open-source engineering organization building fast, deterministic systems tools in Rust. Our work eliminates legacy friction in C++ dependency management and delivers private, terminal-native utilities.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={ORG_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="ks-btn-primary"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>github.com/KnightShadows</span>
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Engineering Principles */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="ks-container">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090b]">
              Core engineering principles
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] p-7"
                >
                  <span className="font-mono text-xs font-medium text-[#2563eb]">{item.label}</span>
                  <h3 className="mt-3 font-heading text-xl font-semibold text-[#09090b]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525b]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Organization Members */}
        <section id="contributors" className="bg-[#f4f4f5] py-16 lg:py-24 border-y border-[#e4e4e7]">
          <div className="ks-container">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090b]">
              Organization members
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {CONTRIBUTORS.map((member) => {
                const isLeadership = member.title === 'Founder' || member.title === 'Co-Founder';
                return (
                  <div
                    key={member.name}
                    className="flex flex-col justify-between rounded-[10px] border border-[#e4e4e7] bg-white p-6"
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-[7px] border border-[#e4e4e7] bg-[#fafafa] font-mono text-xs font-semibold text-[#09090b]">
                        {member.initials}
                      </div>
                      <h3 className="mt-4 font-heading text-lg font-semibold text-[#09090b]">
                        {member.name}
                      </h3>
                      <div className="mt-1.5">
                        <span
                          className={`inline-block rounded-[4px] px-2 py-0.5 font-mono text-[10px] font-medium ${
                            isLeadership
                              ? 'bg-[#09090b] text-white'
                              : 'bg-[#f4f4f5] border border-[#e4e4e7] text-[#3f3f46]'
                          }`}
                        >
                          {member.title}
                        </span>
                      </div>
                      {member.tenure && (
                        <div className="mt-3 flex items-center gap-2 font-mono text-[11px] text-[#71717a] tabular-nums">
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              member.active ? 'bg-[#16a34a]' : 'bg-[#a1a1aa]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{member.tenure}</span>
                        </div>
                      )}
                    </div>
                    <p className="mt-4 border-t border-[#e4e4e7] pt-3 text-xs leading-relaxed text-[#52525b]">
                      {member.focus}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Product Directory */}
        <section className="bg-white py-16 lg:py-24">
          <div className="ks-container">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090b]">
              Open-source products
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col justify-between rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[#71717a]">
                        {product.category}
                      </span>
                      <span className="rounded bg-[#09090b] px-2 py-0.5 font-mono text-[11px] font-medium text-white tabular-nums">
                        {product.version}
                      </span>
                    </div>
                    <h3 className="mt-3 font-heading text-2xl font-semibold text-[#09090b]" translate="no">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3f3f46]">{product.description}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#e4e4e7] pt-4">
                    <Link
                      href={product.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:underline"
                    >
                      <span>Inspect {product.name}</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={product.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs font-medium text-[#52525b] hover:text-[#09090b]"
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
