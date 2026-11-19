import Link from 'next/link';
import { GitHubIcon, KnightLogo } from './Icons';
import { ORG_INFO } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-[#1c2d3f] bg-[#04070c] py-14 text-white">
      <div className="ks-container">
        <div className="grid gap-10 md:grid-cols-12 items-start">
          {/* Navigation grid */}
          <ul className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
            <li>
              <Link
                href="/products/beru"
                className="font-heading text-base font-bold uppercase tracking-wider text-[#93c5fd] transition-colors hover:text-[#38bdf8]"
              >
                Beru
              </Link>
            </li>
            <li>
              <Link
                href="/products/tuipdf"
                className="font-heading text-base font-bold uppercase tracking-wider text-[#93c5fd] transition-colors hover:text-[#38bdf8]"
              >
                tuipdf
              </Link>
            </li>
            <li>
              <Link
                href="/products/beru-index"
                className="font-heading text-base font-bold uppercase tracking-wider text-[#93c5fd] transition-colors hover:text-[#38bdf8]"
              >
                beru_index
              </Link>
            </li>
            <li>
              <a
                href={ORG_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-heading text-base font-bold uppercase tracking-wider text-[#93c5fd] transition-colors hover:text-[#38bdf8]"
              >
                GitHub
              </a>
            </li>
            <li>
              <Link
                href="/about"
                className="font-heading text-base font-bold uppercase tracking-wider text-[#93c5fd] transition-colors hover:text-[#38bdf8]"
              >
                Organization
              </Link>
            </li>
            <li>
              <Link
                href="/docs/beru"
                className="font-heading text-base font-bold uppercase tracking-wider text-[#93c5fd] transition-colors hover:text-[#38bdf8]"
              >
                Beru Docs
              </Link>
            </li>
            <li>
              <a
                href="https://github.com/KnightShadows/beru/releases"
                target="_blank"
                rel="noreferrer"
                className="font-heading text-base font-bold uppercase tracking-wider text-[#93c5fd] transition-colors hover:text-[#38bdf8]"
              >
                Releases
              </a>
            </li>
          </ul>

          {/* Right Brand Emblem */}
          <div className="md:col-span-5 flex flex-col md:items-end gap-3">
            <div className="flex items-center gap-3">
              <KnightLogo className="h-9 w-9 shrink-0 text-[#38bdf8]" />
              <span className="font-heading text-xl font-black uppercase tracking-[0.08em] text-white">
                KNIGHTSHADOWS
              </span>
            </div>
            <p className="text-sm text-[#64748b] md:text-right max-w-sm">
              High-performance developer tooling built in Rust — fast, deterministic, and local-first.
            </p>
          </div>
        </div>

        {/* Bottom Legal & GitHub Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-[#1c2d3f] pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center gap-6">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#64748b]">
              © 2026 KNIGHTSHADOWS · {ORG_INFO.location}
            </span>
            <Link
              href="/about"
              className="font-mono text-xs font-semibold uppercase tracking-wider text-[#93c5fd] underline underline-offset-4 hover:text-[#38bdf8]"
            >
              About &amp; Licenses
            </Link>
          </div>

          <a
            href={ORG_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="KnightShadows GitHub"
            className="inline-flex items-center gap-2 rounded-[5px] border border-[#1c2d3f] bg-[#0e1824] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#93c5fd] transition-colors hover:border-[#38bdf8] hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>github.com/KnightShadows</span>
          </a>
        </div>
      </div>
    </footer>
  );
}