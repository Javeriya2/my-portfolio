import { useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

interface ContactSectionProps {
  onOpenResumePreview: () => void;
}

export default function ContactSection({ onOpenResumePreview }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback handled by mailto link
    }
  };

  const handleDownloadResume = async () => {
    setDownloading(true);
    const result = await downloadResumePdf();
    setDownloading(false);
    if (!result.ok) {
      onOpenResumePreview();
    }
  };

  return (
    <section id="contact" className="border-b border-[rgba(148,163,184,0.14)] bg-[#0B0F18]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#60A5FA]">Get In Touch</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Open to Java &amp; Backend Engineering Conversations
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9AA7BD] sm:text-base">
              Available for backend software engineering roles focused on Java, Spring Boot,
              microservices, relational &amp; search databases, and scalable API design.
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-[#CBD5E1]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>
                  {PROFILE.name} · {PROFILE.shortLocation}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="font-mono text-xs hover:text-white sm:text-sm"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={downloading}
                onClick={handleDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] disabled:opacity-70 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {downloading ? 'Preparing PDF...' : 'Download Resume (PDF)'}
              </button>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.24)] bg-[#0E1420] px-4 py-2.5 text-sm font-medium text-[#E6EDF7] transition-colors hover:border-[#60A5FA]/60 whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                View Resume
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.24)] bg-[#0E1420] px-5 py-2.5 text-sm font-medium text-[#E6EDF7] transition-colors hover:border-[#60A5FA]/60 whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                Send Email
              </a>
            </div>
          </div>

          {/* Direct Channels Card */}
          <div className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#0E1420] p-6 lg:col-span-6">
            <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
              Direct Contact &amp; Developer Profiles
            </h3>

            <div className="mt-5 divide-y divide-[rgba(148,163,184,0.14)]">
              {/* Email Row with Copy Action */}
              <div className="flex flex-col gap-2 py-3.5 first:pt-0 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#9AA7BD]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono text-sm text-[#F8FAFC] hover:text-[#60A5FA]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 self-start rounded-md border border-[rgba(148,163,184,0.2)] bg-[#080B12] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#60A5FA] hover:text-white sm:self-auto"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#9AA7BD]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#9AA7BD]">GitHub</p>
                    <p className="font-mono text-sm text-[#E6EDF7]">github.com/Javeriya2</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#6C7A93]" aria-hidden="true" />
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#9AA7BD]">LinkedIn</p>
                    <p className="font-mono text-sm text-[#E6EDF7]">linkedin.com/in/javeriya-taj</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#6C7A93]" aria-hidden="true" />
              </a>

              {/* LeetCode */}
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 last:pb-0 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Code2 className="h-4 w-4 text-[#A78BFA] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#9AA7BD]">LeetCode</p>
                    <p className="font-mono text-sm text-[#E6EDF7]">leetcode.com/u/SilentStack</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#6C7A93]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
