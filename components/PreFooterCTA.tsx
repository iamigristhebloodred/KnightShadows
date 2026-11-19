import Link from 'next/link';
import { ArrowRightIcon, GitHubIcon } from './Icons';
import { ORG_INFO } from '@/lib/data';

export default function PreFooterCTA() {
  return (
    <section className="bg-[#070c14] pb-16">
      <div className="ks-container">
        <div className="relative overflow-hidden rounded-[18px] border border-[#1c2d3f] bg-[#0e1824] text-white shadow-2xl">
          <div className="pointer-events-none absolute inset-0 astral-hatch-subtle opacity-35" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[540px] -translate-x-1/2 rounded-full bg-[#38bdf8]/[0.05] blur-3xl" />

          <div className="relative z-10 px-6 py-16 sm:py-20 text-center">
            <span className="ks-subtitle">Open Source · Pure Rust</span>
            <h2 className="mx-auto mt-3 max-w-3xl font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Supercharge your systems workflow
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#93c5fd]">
              Start building C++ cleanly with Beru, explore 223+ community recipes, or optimize PDFs offline with tuipdf.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/products/beru"
                className="ks-btn bg-[#38bdf8] text-[#030b14] font-bold text-xs uppercase tracking-wider hover:bg-[#7dd3fc] shadow-[0_0_18px_rgba(56,189,248,0.3)]"
              >
                <span>Get Started with Beru</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={ORG_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="ks-btn border border-[#1c2d3f] bg-[#0c1320] text-[#93c5fd] font-bold text-xs uppercase tracking-wider hover:bg-[#101b2a] hover:text-white hover:border-[#38bdf8]/50"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Explore GitHub Org</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}