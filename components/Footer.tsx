import Link from 'next/link';
import { GitHubIcon, KnightLogo } from './Icons';
import { ORG_INFO } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-[#e4e4e7] bg-[#fafafa] py-14 text-[#09090b]">
      <div className="ks-container">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Brand Summary */}
          <div className="lg:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[#09090b]">
              <KnightLogo className="h-8 w-8 shrink-0" />
              <span
                className="font-heading text-base font-bold uppercase tracking-[0.04em] text-[#09090b]"
                translate="no"
              >
                KNIGHTSHADOWS
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#52525b]">
              High-performance developer tooling built in Rust — fast, deterministic, and local-first.
            </p>
          </div>

          {/* Structured Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-xs font-medium text-[#71717a]">Products</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/products/beru" className="text-[#3f3f46] transition-colors hover:text-[#09090b]" translate="no">
                    Beru
                  </Link>
                </li>
                <li>
                  <Link href="/products/tuipdf" className="text-[#3f3f46] transition-colors hover:text-[#09090b]" translate="no">
                    tuipdf
                  </Link>
                </li>
                <li>
                  <Link href="/products/beru-index" className="text-[#3f3f46] transition-colors hover:text-[#09090b]" translate="no">
                    beru_index
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-medium text-[#71717a]">Documentation</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/docs/beru" className="text-[#3f3f46] transition-colors hover:text-[#09090b]">
                    The Beru Book
                  </Link>
                </li>
                <li>
                  <Link href="/docs/beru/getting-started" className="text-[#3f3f46] transition-colors hover:text-[#09090b]">
                    Getting Started
                  </Link>
                </li>
                <li>
                  <Link href="/docs/beru/reference-cli" className="text-[#3f3f46] transition-colors hover:text-[#09090b]">
                    CLI Reference
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-medium text-[#71717a]">Organization</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/about" className="text-[#3f3f46] transition-colors hover:text-[#09090b]">
                    About &amp; Members
                  </Link>
                </li>
                <li>
                  <a
                    href={ORG_INFO.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#3f3f46] transition-colors hover:text-[#09090b]"
                  >
                    GitHub Organization
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/KnightShadows/beru/releases"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#3f3f46] transition-colors hover:text-[#09090b]"
                  >
                    Releases
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & GitHub Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#e4e4e7] pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5">
            <span className="font-mono text-xs text-[#71717a]">
              © 2026 KNIGHTSHADOWS · {ORG_INFO.location}
            </span>
            <Link
              href="/about"
              className="font-mono text-xs font-medium text-[#3f3f46] underline decoration-[#d4d4d8] underline-offset-4 transition-colors hover:text-[#09090b] hover:decoration-[#09090b]"
            >
              About &amp; Licenses
            </Link>
          </div>

          <a
            href={ORG_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="KnightShadows GitHub"
            className="inline-flex min-h-[34px] items-center gap-2 rounded-[6px] border border-[#e4e4e7] bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#3f3f46] transition-colors hover:border-[#d4d4d8] hover:text-[#09090b]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>github.com/KnightShadows</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
