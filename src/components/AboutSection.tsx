import { ABOUT_DATA } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="border-b border-[rgba(148,163,184,0.14)] bg-[#080B12]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#60A5FA]">About Me</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Practical backend engineering focused on internal mechanics
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-[#CBD5E1]">
              {ABOUT_DATA.lead}
            </p>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-[#9AA7BD] sm:text-base lg:col-span-7">
            {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* 3-Column Engineering Focus Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[rgba(148,163,184,0.14)] pt-10 md:grid-cols-3">
          {ABOUT_DATA.focusAreas.map((area, index) => (
            <div
              key={area.title}
              className="rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#0E1420] p-6"
            >
              <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                0{index + 1}.
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#F8FAFC]">
                {area.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9AA7BD]">{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
