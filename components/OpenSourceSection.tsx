import { ExternalLinkIcon, GitHubIcon } from './Icons';
import { CONTRIBUTORS, ORG_INFO } from '@/lib/data';

export default function OpenSourceSection() {
  return (
    <section className="relative overflow-hidden bg-[#070c14] py-20 lg:py-28 text-white border-t border-[#1c2d3f]">
      {/* Background Architectural Texture */}
      <div className="pointer-events-none absolute inset-0 ks-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38bdf8]/[0.02] blur-[120px]" />

      <div className="ks-container relative z-10">
        {/* Core Technical Tenets Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-14">
          <div className="rounded-[10px] border border-[#1c2d3f] bg-[#0e1824] p-5 font-mono text-xs">
            <div className="text-[#38bdf8] font-bold uppercase tracking-wider">01 · Licensing</div>
            <div className="mt-2 text-white font-bold font-heading text-sm">MIT &amp; Apache-2.0</div>
            <p className="mt-1 text-[#64748b] font-sans">Permissive, enterprise-ready open source.</p>
          </div>

          <div className="rounded-[10px] border border-[#1c2d3f] bg-[#0e1824] p-5 font-mono text-xs">
            <div className="text-[#38bdf8] font-bold uppercase tracking-wider">02 · Core Engine</div>
            <div className="mt-2 text-white font-bold font-heading text-sm">Rust 1.85+ Native</div>
            <p className="mt-1 text-[#64748b] font-sans">Single standalone binaries with zero runtime.</p>
          </div>

          <div className="rounded-[10px] border border-[#1c2d3f] bg-[#0e1824] p-5 font-mono text-xs">
            <div className="text-[#38bdf8] font-bold uppercase tracking-wider">03 · Privacy First</div>
            <div className="mt-2 text-white font-bold font-heading text-sm">Zero Telemetry</div>
            <p className="mt-1 text-[#64748b] font-sans">Air-gap ready, 100% offline local execution.</p>
          </div>

          <div className="rounded-[10px] border border-[#1c2d3f] bg-[#0e1824] p-5 font-mono text-xs">
            <div className="text-[#38bdf8] font-bold uppercase tracking-wider">04 · Ecosystem</div>
            <div className="mt-2 text-white font-bold font-heading text-sm">223+ Recipes</div>
            <p className="mt-1 text-[#64748b] font-sans">Curated C/C++ packages in beru_index.</p>
          </div>
        </div>

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center space-y-4 mb-12">
          <span className="ks-subtitle">People &amp; Organization</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Organization Members
          </h2>
          <p className="text-base text-[#93c5fd] leading-relaxed">
            KnightShadows is built by systems engineers focused on developer tooling performance and cryptographic reproducibility.
          </p>
        </div>

        {/* Organization Members Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CONTRIBUTORS.map((person) => {
            const isLeadership = person.title === 'Founder' || person.title === 'Co-Founder';
            return (
              <div
                key={person.name}
                className="group flex flex-col justify-between gap-4 rounded-[12px] border border-[#1c2d3f] bg-[#0e1824] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8]/60 hover:bg-[#111f30] hover:shadow-[0_12px_32px_rgba(0,0,0,0.6)]"
              >
                <div className="space-y-3">
                  {/* Monogram squircle + Name */}
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#1c2d3f] bg-[#04070c] font-mono text-xs font-bold text-[#38bdf8] shadow-inner">
                      {person.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-heading text-sm font-bold text-white group-hover:text-[#38bdf8] transition-colors">
                        {person.name}
                      </div>
                      <div className="mt-0.5">
                        <span
                          className={`inline-block rounded-[4px] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                            isLeadership
                              ? 'bg-[#38bdf8]/15 border border-[#38bdf8]/40 text-[#38bdf8]'
                              : 'bg-[#132030] border border-[#1c2d3f] text-[#93c5fd]'
                          }`}
                        >
                          {person.title}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Engineering Focus */}
                  <p className="text-xs leading-relaxed text-[#64748b]">
                    {person.focus}
                  </p>
                </div>

                {/* Tenure row (only rendered when non-empty) */}
                {person.tenure && (
                  <div className="flex items-center gap-2 border-t border-[#1c2d3f] pt-3 font-mono text-[11px] text-[#93c5fd]">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        person.active
                          ? 'bg-[#34d399] shadow-[0_0_8px_#34d399]'
                          : 'bg-[#475569]'
                      }`}
                      title={person.active ? 'Active Contributor' : 'Past Tenure'}
                    />
                    <span className="truncate">{person.tenure}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom GitHub Link Pill */}
        <div className="mt-12 flex justify-center">
          <a
            href={ORG_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-[6px] border border-[#1c2d3f] bg-[#0e1824] px-5 py-2.5 font-mono text-xs font-semibold text-[#93c5fd] transition-all hover:border-[#38bdf8] hover:text-white hover:bg-[#111f30]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>github.com/KnightShadows</span>
            <ExternalLinkIcon className="h-3.5 w-3.5 text-[#38bdf8]" />
          </a>
        </div>
      </div>
    </section>
  );
}