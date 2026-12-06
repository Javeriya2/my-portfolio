import { ArrowUpRight, Award, BookOpen, Code2, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA, MINDSET_DATA, PROFILE } from '../data/portfolioData';

export default function EducationAndMindset() {
  return (
    <>
      {/* Education, Honors & Certifications */}
      <section id="education" className="border-b border-[rgba(148,163,184,0.14)] bg-[#0B0F18]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#60A5FA]">
              Academic Foundation &amp; Recognition
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Education, Honors &amp; Certifications
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Education + Honor */}
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#0E1420] p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-[#60A5FA]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Education</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#F8FAFC]">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="mt-1 text-sm text-[#CBD5E1]">{EDUCATION_DATA.institution}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[rgba(148,163,184,0.14)] pt-4 font-mono text-xs text-[#9AA7BD] tabular-nums">
                  <span>{EDUCATION_DATA.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#E2E8F0]">CGPA: {EDUCATION_DATA.cgpa}</span>
                </div>
              </div>

              {EDUCATION_DATA.honors.map((honor) => (
                <div
                  key={honor.title}
                  className="rounded-xl border border-[rgba(139,92,246,0.28)] bg-[#0E1420] p-6"
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-[#A78BFA]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>Recognition</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#F8FAFC]">
                    {honor.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#CBD5E1]">{honor.issuer}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#9AA7BD] sm:text-sm">
                    {honor.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#0E1420] p-6 lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#60A5FA]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Verified Certifications</span>
              </div>

              <ul className="mt-5 divide-y divide-[rgba(148,163,184,0.14)]">
                {EDUCATION_DATA.certifications.map((cert, idx) => (
                  <li
                    key={cert.title}
                    className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium text-[#E6EDF7]">{cert.title}</span>
                    </div>
                    <span className="pl-7 font-mono text-xs text-[#9AA7BD] sm:pl-0">
                      {cert.provider}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Mindset: Low-Level Design & Problem Solving */}
      <section id="mindset" className="border-b border-[rgba(148,163,184,0.14)] bg-[#080B12]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-wide text-[#A78BFA]">
                Ongoing Engineering Growth
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                {MINDSET_DATA.title}
              </h2>
              <p className="mt-2 text-base font-medium text-[#CBD5E1]">{MINDSET_DATA.subtitle}</p>
              <p className="mt-2 text-sm text-[#9AA7BD]">{MINDSET_DATA.disclaimer}</p>
            </div>

            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg border border-[rgba(139,92,246,0.4)] bg-[#141A2E] px-4 py-2.5 text-sm font-medium text-[#E6EDF7] transition-colors hover:border-[#A78BFA] hover:bg-[#1B223D] whitespace-nowrap"
            >
              <Code2 className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
              LeetCode Profile (@SilentStack)
              <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MINDSET_DATA.topics.map((topic, idx) => (
              <div
                key={topic.name}
                className="rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#0E1420] p-5"
              >
                <span className="font-mono text-xs text-[#A78BFA] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-[#F8FAFC]">
                  {topic.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9AA7BD] sm:text-sm">
                  {topic.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
