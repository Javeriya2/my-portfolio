import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EXPERIENCE_CONTRIBUTIONS, PROFILE } from '../data/portfolioData';

type CategoryFilter = 'All' | 'APIs & Architecture' | 'Data & Search' | 'Workflows & Operations';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'APIs & Architecture',
  'Data & Search',
  'Workflows & Operations',
];

export default function ExperienceSection() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [showImplementationDetail, setShowImplementationDetail] = useState(false);

  const visibleContributions =
    selectedCategory === 'All'
      ? EXPERIENCE_CONTRIBUTIONS
      : EXPERIENCE_CONTRIBUTIONS.filter((item) => item.category === selectedCategory);

  return (
    <section id="experience" className="border-b border-[rgba(148,163,184,0.14)] bg-[#0B0F18]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#60A5FA]">
              Professional Experience
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {PROFILE.company}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#9AA7BD]">
              <span className="font-medium text-[#E2E8F0]">{PROFILE.roleAtCompany}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-xs text-[#CBD5E1]">{PROFILE.durationAtCompany}</span>
              <span aria-hidden="true">·</span>
              <span>Bengaluru, Karnataka</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Interactive Category Filter */}
            <div
              role="group"
              aria-label="Filter experience contributions by domain"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-[rgba(148,163,184,0.16)] bg-[#0E1420] p-1"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#3B82F6] text-white'
                        : 'text-[#9AA7BD] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowImplementationDetail((prev) => !prev)}
              aria-expanded={showImplementationDetail}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0E1420] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/50 hover:text-white whitespace-nowrap shrink-0"
            >
              <span>{showImplementationDetail ? 'Hide Engineering Context' : 'Expand Engineering Context'}</span>
              {showImplementationDetail ? (
                <ChevronUp className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Contributions List */}
        <div className="mt-10 divide-y divide-[rgba(148,163,184,0.14)] rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#0E1420]">
          {visibleContributions.map((item, idx) => (
            <article key={item.id} className="p-6 transition-colors hover:bg-[#121928]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 font-mono text-xs text-[#60A5FA] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#8B5CF6]">{item.category}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E6EDF7] sm:text-base">
                      {item.summary}
                    </p>

                    {showImplementationDetail && (
                      <p className="mt-3 rounded-lg border border-[rgba(148,163,184,0.14)] bg-[#080B12] px-4 py-3 text-xs leading-relaxed text-[#9AA7BD] sm:text-sm">
                        {item.detail}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#7E8CA4]">
                      {item.technologies.map((tech, techIdx) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span>{tech}</span>
                          {techIdx < item.technologies.length - 1 && (
                            <span aria-hidden="true" className="text-[#475569]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
