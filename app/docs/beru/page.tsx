import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BeruDocsShell from '@/components/BeruDocsShell';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { getBeruDocSections, getDocBySlug } from '@/lib/beru-docs';

export const metadata: Metadata = {
  title: 'Beru Documentation — The Beru Book | KNIGHTSHADOWS',
  description:
    'Official documentation for Beru, the declarative C++ package manager and build orchestrator built in Rust by KnightShadows.',
};

const QUICK_JUMP = [
  {
    eyebrow: 'Start Here',
    title: 'Getting Started',
    desc: 'Install Beru, verify prerequisites with beru setup, and scaffold your first C++20 project.',
    href: '/docs/beru/getting-started',
  },
  {
    eyebrow: 'Reference',
    title: 'Beru.toml Manifest',
    desc: 'Full specification for [package], [dependencies], [workspace], [profile], and [system-dependencies].',
    href: '/docs/beru/reference-manifest-berutoml',
  },
  {
    eyebrow: 'CLI Manual',
    title: 'CLI Reference',
    desc: 'Complete command manual covering new, add, build, run, test, vendor, setup, and self-update.',
    href: '/docs/beru/reference-cli',
  },
  {
    eyebrow: 'Deep Dive',
    title: 'Architecture & PubGrub',
    desc: 'How Beru parses manifests, solves constraints mathematically, isolates ABIs, and synthesizes CMake.',
    href: '/docs/beru/architecture',
  },
];

export default function BeruDocsHomePage() {
  const sections = getBeruDocSections();
  const page = getDocBySlug('');

  if (!page) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#09090b]">
      <Navbar />
      <main id="main-content">
        <BeruDocsShell sections={sections} page={page}>
          {/* Quick-Start Cards */}
          <div className="mb-10 grid gap-4 sm:grid-cols-2">
            {QUICK_JUMP.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group rounded-[10px] border border-[#e4e4e7] bg-white p-5 transition-colors hover:border-[#09090b]"
              >
                <span className="font-mono text-[11px] font-medium text-[#2563eb]">
                  {card.eyebrow}
                </span>
                <div className="mt-1.5 font-heading text-lg font-semibold text-[#09090b] group-hover:text-[#2563eb] transition-colors">
                  {card.title} →
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525b]">{card.desc}</p>
              </Link>
            ))}
          </div>

          <MarkdownRenderer markdown={page.markdown} />
        </BeruDocsShell>
      </main>
      <Footer />
    </div>
  );
}
