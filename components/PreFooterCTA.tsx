import Link from 'next/link';
import { ArrowRightIcon, GitHubIcon } from './Icons';
import { ORG_INFO } from '@/lib/data';

export default function PreFooterCTA() {
  return (
    <section className="bg-[#111113] py-16 sm:py-20 text-[#f4f4f5] border-t border-[#27272a]">
      <div className="ks-container flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
            Build C++ and optimize PDFs locally
          </h2>
          <p className="text-base leading-relaxed text-[#a1a1aa]">
            Start resolving C++ dependencies with Beru, browse 223+ declarative recipes in beru_index, or compress PDFs offline with tuipdf.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
          <Link
            href="/products/beru"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[7px] bg-white px-5 py-2 text-sm font-medium text-[#09090b] transition-colors hover:bg-[#e4e4e7]"
          >
            <span>Explore Beru</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <a
            href={ORG_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[7px] border border-[#27272a] bg-[#18181b] px-5 py-2 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-[#3f3f46] hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>View on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
