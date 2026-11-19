import Link from 'next/link';
import { ArrowRightIcon, BeruIcon, IndexIcon, TuipdfIcon } from './Icons';
import { RELEASES } from '@/lib/data';

export default function ReleasesSection() {
  const [featured, ...secondary] = RELEASES;

  return (
    <section className="bg-[#070c14] py-20 lg:py-28 text-white border-t border-[#1c2d3f]">
      <div className="ks-container">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <span className="ks-subtitle">Changelog &amp; Releases</span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Space to ship
            </h2>
          </div>
          <a
            href="https://github.com/KnightShadows"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8] hover:underline"
          >
            <span>All GitHub Releases</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Featured Release */}
          <div className="lg:col-span-7">
            <Link
              href={featured.slug}
              className="ks-card group block overflow-hidden rounded-[16px] border border-[#1c2d3f] bg-[#0e1824]"
            >
              <div className="relative flex h-[240px] sm:h-[300px] items-center justify-center bg-[#070c14] astral-hatch-subtle p-8 border-b border-[#1c2d3f]">
                <div className="flex flex-col items-center gap-4 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-[14px] border border-[#1c2d3f] bg-[#04070c] text-[#38bdf8] shadow-lg">
                    <BeruIcon className="h-8 w-8" />
                  </span>
                  <span className="rounded-full bg-[#38bdf8] px-4 py-1 font-mono text-xs font-bold text-[#030b14]">
                    {featured.badge}
                  </span>
                </div>

                {/* Notched Category Tag */}
                <div className="absolute bottom-0 left-0 rounded-tr-[12px] bg-[#0e1824] border-t border-r border-[#1c2d3f] px-5 pb-2 pt-2 font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                  {featured.category}
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                  {featured.date}
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-[#38bdf8] transition-colors">
                  {featured.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#93c5fd]">
                  {featured.summary}
                </p>
              </div>
            </Link>
          </div>

          {/* Secondary Notes */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondary.map((item, idx) => (
              <Link
                key={item.title}
                href={item.slug}
                className="ks-card group flex-1 overflow-hidden rounded-[16px] border border-[#1c2d3f] bg-[#0e1824]"
              >
                <div className="relative flex h-[140px] items-center justify-between bg-[#070c14] px-7 border-b border-[#1c2d3f]">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-[#1c2d3f] bg-[#04070c] text-[#38bdf8]">
                      {idx === 0 ? <TuipdfIcon className="h-6 w-6" /> : <IndexIcon className="h-6 w-6" />}
                    </span>
                    <span className="rounded bg-[#132030] border border-[#1c2d3f] px-2.5 py-1 font-mono text-xs font-bold text-[#34d399]">
                      {item.badge}
                    </span>
                  </div>

                  {/* Notched Category Tag */}
                  <div className="absolute bottom-0 left-0 rounded-tr-[10px] bg-[#0e1824] border-t border-r border-[#1c2d3f] px-4 pb-1.5 pt-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
                    {item.category}
                  </div>
                </div>

                <div className="p-6 space-y-2.5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                    {item.date}
                  </p>
                  <h3 className="font-heading text-lg font-bold text-white group-hover:text-[#38bdf8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#93c5fd]">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}