import { useState } from 'react';
import {
  ArrowDownRight,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

interface HeroProps {
  onOpenResumePreview: () => void;
}

export default function Hero({ onOpenResumePreview }: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  const handleDownloadResume = async () => {
    setDownloading(true);
    setDownloadNote(null);
    const result = await downloadResumePdf();
    setDownloading(false);
    if (!result.ok) {
      setDownloadNote('Opening PDF viewer so you can view or save directly.');
      onOpenResumePreview();
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[rgba(148,163,184,0.14)] bg-engineering-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-[#3B82F6]/[0.07] via-[#8B5CF6]/[0.03] to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Engineering Identity & Core CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Quiet unboxed metadata line */}
              <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#9AA7BD]">
                <span className="text-[#60A5FA]">{PROFILE.title}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.experienceLabel} experience</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.company}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.shortLocation}</span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                {PROFILE.hero.greeting}
              </h1>

              <p className="mt-4 max-w-2xl font-display text-xl font-medium leading-snug text-[#CBD5E1] sm:text-2xl">
                {PROFILE.hero.headline}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9AA7BD]">
                {PROFILE.hero.supportingText}
              </p>

              {/* Technical Tags — unboxed typographic strip */}
              <div className="mt-7 border-y border-[rgba(148,163,184,0.14)] py-4">
                <p className="mb-2 text-xs font-medium text-[#6C7A93]">Core Backend Stack</p>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-[#E2E8F0] sm:text-sm">
                  {PROFILE.hero.tags.map((tag, index) => (
                    <span key={tag} className="inline-flex items-center gap-2.5">
                      <span>{tag}</span>
                      {index < PROFILE.hero.tags.length - 1 && (
                        <span aria-hidden="true" className="text-[#475569]">
                          |
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons & External Profile Links */}
            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={downloading}
                  onClick={handleDownloadResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB] disabled:opacity-70 whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {downloading ? 'Preparing PDF...' : 'Download Resume'}
                </button>

                <button
                  type="button"
                  onClick={onOpenResumePreview}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.24)] bg-[#0E1420] px-4 py-2.5 text-sm font-medium text-[#E6EDF7] transition-colors duration-150 hover:border-[#60A5FA]/50 hover:bg-[#141C2C] whitespace-nowrap shrink-0"
                >
                  <FileText className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  View Resume
                </button>

                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.24)] bg-[#0E1420] px-5 py-2.5 text-sm font-medium text-[#E6EDF7] transition-colors duration-150 hover:border-[#60A5FA]/50 hover:bg-[#141C2C] whitespace-nowrap shrink-0"
                >
                  Explore Projects
                  <ArrowDownRight className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-transparent px-4 py-2.5 text-sm font-medium text-[#CBD5E1] transition-colors duration-150 hover:bg-[#0E1420] hover:text-white whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  Contact Me
                </a>
              </div>

              {downloadNote && (
                <p className="text-xs text-[#9AA7BD]">{downloadNote}</p>
              )}

              <div className="flex flex-wrap items-center gap-6 text-sm text-[#9AA7BD]">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-white"
                >
                  <Code2 className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>LeetCode</span>
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Real Professional Portrait */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0E1420]">
              <div className="relative flex-1 overflow-hidden bg-[#141C2C] min-h-[320px] sm:min-h-[380px]">
                {!imageFailed ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt="Portrait of Javeriya Taj, Java Backend Engineer"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0E1420] to-[#1A2438] p-8 text-center">
                    <span className="font-display text-3xl font-bold text-[#E6EDF7]">JT</span>
                    <span className="mt-2 text-sm text-[#9AA7BD]">{PROFILE.name}</span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0E1420] to-transparent"
                />
              </div>

              <div className="border-t border-[rgba(148,163,184,0.14)] px-5 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-base font-semibold text-[#F8FAFC]">
                      {PROFILE.name}
                    </p>
                    <p className="text-xs text-[#9AA7BD]">
                      {PROFILE.roleAtCompany} · {PROFILE.company}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#60A5FA] whitespace-nowrap">
                    {PROFILE.durationAtCompany}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
