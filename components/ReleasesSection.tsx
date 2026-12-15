import Link from 'next/link';
import { ArrowRightIcon, BeruIcon, IndexIcon, TuipdfIcon } from './Icons';
import { RELEASES } from '@/lib/data';

const FEATURED_NOTES = [
  'Prebuilt binaries across Linux musl, macOS, and Windows',
  'Single-file `beru run script.cpp` execution with inline deps',
  'Automated `beru setup` toolchain probe & CMakePresets generation',
];

export default function ReleasesSection() {
  const [featured, ...secondary] = RELEASES;

  return (
    <section className="bg-[#fafafa] py-20 lg:py-24 text-[#09090b] border-t border-[#e4e4e7]">
      <div className="ks-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-[#09090b]">
              Recent releases and milestones
            </h2>
          </div>
          <a
            href="https://github.com/KnightShadows"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2563eb] hover:underline"
          >
            <span>All GitHub releases</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Featured Release */}
          <div className="lg:col-span-7">
            <Link
              href={featured.slug}
              className="group flex h-full flex-col justify-between rounded-[10px] border border-[#e4e4e7] bg-white p-6 sm:p-8 transition-colors hover:border-[#a1a1aa]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e7] pb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#e4e4e7] bg-[#fafafa] text-[#09090b]">
                      <BeruIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#2563eb]">
                        {featured.category}
                      </span>
                      <p className="font-mono text-xs text-[#71717a]">{featured.date}</p>
                    </div>
                  </div>
                  <span className="rounded bg-[#09090b] px-2.5 py-1 font-mono text-xs font-medium text-white tabular-nums">
                    {featured.badge}
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-2xl font-semibold leading-snug text-[#09090b] group-hover:text-[#2563eb] transition-colors">
                  {featured.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#3f3f46]">{featured.summary}</p>

                <ul className="mt-6 space-y-2 border-t border-[#e4e4e7] pt-5">
                  {FEATURED_NOTES.map((note) => (
                    <li key={note} className="flex items-start gap-2.5 text-sm text-[#52525b]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]" aria-hidden="true" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2563eb]">
                <span>Inspect Beru v0.6.2</span>
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          </div>

          {/* Secondary Releases */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondary.map((item, idx) => (
              <Link
                key={item.title}
                href={item.slug}
                className="group flex flex-1 flex-col justify-between rounded-[10px] border border-[#e4e4e7] bg-white p-6 transition-colors hover:border-[#a1a1aa]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4e4e7] pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-[7px] border border-[#e4e4e7] bg-[#fafafa] text-[#09090b]">
                        {idx === 0 ? <TuipdfIcon className="h-4 w-4" /> : <IndexIcon className="h-4 w-4" />}
                      </span>
                      <div>
                        <span className="font-mono text-[11px] font-semibold text-[#2563eb]">
                          {item.category}
                        </span>
                        <p className="font-mono text-[11px] text-[#71717a]">{item.date}</p>
                      </div>
                    </div>
                    <span className="rounded border border-[#e4e4e7] bg-[#f4f4f5] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#3f3f46] tabular-nums">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-semibold text-[#09090b] group-hover:text-[#2563eb] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525b]">{item.summary}</p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2563eb]">
                  <span>{idx === 0 ? 'Inspect tuipdf' : 'Browse registry'}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
