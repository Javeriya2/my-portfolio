import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

type SkillContextFilter = 'All' | 'Production' | 'Project' | 'Tooling';

const FILTERS: { label: string; value: SkillContextFilter }[] = [
  { label: 'All Technologies', value: 'All' },
  { label: 'Production Work', value: 'Production' },
  { label: 'Project & Cloud', value: 'Project' },
  { label: 'Developer Tools', value: 'Tooling' },
];

export default function SkillsSection() {
  const [filter, setFilter] = useState<SkillContextFilter>('All');

  const filteredGroups = SKILL_GROUPS.map((group) => ({
    ...group,
    items:
      filter === 'All'
        ? group.items
        : group.items.filter((item) => item.context === filter),
  })).filter((group) => group.items.length > 0);

  return (
    <section id="skills" className="border-b border-[rgba(148,163,184,0.14)] bg-[#080B12]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#60A5FA]">Technical Stack</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Technical Skills &amp; Ecosystem
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA7BD]">
              Organized by practical usage across production backend systems, personal cloud
              projects, and daily engineering tooling.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter skills by experience context"
            className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-[rgba(148,163,184,0.16)] bg-[#0E1420] p-1"
          >
            {FILTERS.map((f) => {
              const active = filter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFilter(f.value)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'bg-[#3B82F6] text-white' : 'text-[#9AA7BD] hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {filteredGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#0E1420] p-5"
            >
              <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                {group.category}
              </h3>

              <ul className="mt-4 divide-y divide-[rgba(148,163,184,0.1)]">
                {group.items.map((item) => (
                  <li key={item.name} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-[#E2E8F0]">{item.name}</span>
                      <span
                        className={`font-mono text-[11px] shrink-0 ${
                          item.context === 'Production'
                            ? 'text-[#60A5FA]'
                            : item.context === 'Project'
                              ? 'text-[#A78BFA]'
                              : 'text-[#6C7A93]'
                        }`}
                      >
                        {item.context}
                      </span>
                    </div>
                    {item.note && (
                      <p className="mt-0.5 text-xs text-[#9AA7BD]">{item.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
