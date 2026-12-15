import { ExternalLinkIcon, GitHubIcon } from './Icons';
import { CONTRIBUTORS, ORG_INFO } from '@/lib/data';

const TENETS = [
  {
    label: 'Licensing',
    value: 'MIT & Apache-2.0',
    desc: 'Permissive, enterprise-ready open source.',
  },
  {
    label: 'Core engine',
    value: 'Rust 1.85+ Native',
    desc: 'Single standalone binaries with zero runtime.',
  },
  {
    label: 'Privacy',
    value: 'Zero Telemetry',
    desc: 'Air-gap ready, 100% offline local execution.',
  },
  {
    label: 'Ecosystem',
    value: '223+ Recipes',
    desc: 'Curated C/C++ packages in beru_index.',
  },
];

export default function OpenSourceSection() {
  return (
    <section className="bg-white py-20 lg:py-24 text-[#09090b]">
      <div className="ks-container">
        {/* Core Technical Tenets: Ruled Editorial Strip */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#e4e4e7] pt-8 mb-16">
          {TENETS.map((tenet) => (
            <div key={tenet.label} className="space-y-1.5">
              <div className="font-mono text-xs font-medium text-[#71717a]">{tenet.label}</div>
              <div className="font-heading text-lg font-semibold text-[#09090b]">{tenet.value}</div>
              <p className="text-sm leading-relaxed text-[#52525b]">{tenet.desc}</p>
            </div>
          ))}
        </div>

        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-[#09090b]">
              Organization members
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#52525b] leading-relaxed">
            Built by systems engineers focused on developer tooling performance and cryptographic reproducibility.
          </p>
        </div>

        {/* Organization Members Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CONTRIBUTORS.map((person) => {
            const isLeadership = person.title === 'Founder' || person.title === 'Co-Founder';
            return (
              <div
                key={person.name}
                className="flex flex-col justify-between gap-4 rounded-[10px] border border-[#e4e4e7] bg-[#fafafa] p-5 transition-colors hover:border-[#d4d4d8]"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[7px] border border-[#e4e4e7] bg-white font-mono text-xs font-semibold text-[#09090b]">
                      {person.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-heading text-sm font-semibold text-[#09090b]">
                        {person.name}
                      </div>
                      <div className="mt-0.5">
                        <span
                          className={`inline-block rounded-[4px] px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                            isLeadership
                              ? 'bg-[#09090b] text-white'
                              : 'bg-white border border-[#e4e4e7] text-[#3f3f46]'
                          }`}
                        >
                          {person.title}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-[#52525b]">{person.focus}</p>
                </div>

                {person.tenure && (
                  <div className="flex items-center gap-2 border-t border-[#e4e4e7] pt-3 font-mono text-[11px] text-[#71717a] tabular-nums">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        person.active ? 'bg-[#16a34a]' : 'bg-[#a1a1aa]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      <span className="sr-only">{person.active ? 'Active: ' : 'Tenure: '}</span>
                      {person.tenure}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom GitHub Link */}
        <div className="mt-10 flex justify-start">
          <a
            href={ORG_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="ks-btn-secondary font-mono text-xs"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>github.com/KnightShadows</span>
            <ExternalLinkIcon className="h-3.5 w-3.5 text-[#52525b]" />
          </a>
        </div>
      </div>
    </section>
  );
}
