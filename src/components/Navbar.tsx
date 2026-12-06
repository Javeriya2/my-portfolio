import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumeDownload';

interface NavbarProps {
  onOpenResumePreview: () => void;
}

const PRIMARY_NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Deep Dives', href: '#deep-dives' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
];

const MOBILE_ALL_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Engineering Deep Dives', href: '#deep-dives' },
  { label: 'Projects', href: '#projects' },
  { label: 'Technical Skills', href: '#skills' },
  { label: 'Education & Recognition', href: '#education' },
  { label: 'Engineering Mindset', href: '#mindset' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResumePreview }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleMobileResumeDownload = async () => {
    setDownloading(true);
    const result = await downloadResumePdf();
    setDownloading(false);
    setMobileMenuOpen(false);
    if (!result.ok) {
      onOpenResumePreview();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(148,163,184,0.14)] bg-[#080B12]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-tight text-[#E6EDF7] whitespace-nowrap shrink-0 transition-colors hover:text-[#60A5FA]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {PRIMARY_NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#9AA7BD] transition-colors duration-150 hover:text-[#E6EDF7] whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA on desktop + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB] whitespace-nowrap shrink-0"
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0E1420] text-[#E6EDF7] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[rgba(148,163,184,0.14)] bg-[#0B101B] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {MOBILE_ALL_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-[#141C2C] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-3">
              <button
                type="button"
                disabled={downloading}
                onClick={handleMobileResumeDownload}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#3B82F6] px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] disabled:opacity-70"
              >
                {downloading ? 'Preparing...' : 'Download Resume'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResumePreview();
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[rgba(148,163,184,0.24)] bg-[#0E1420] px-3 py-2.5 text-sm font-medium text-[#E6EDF7] transition-colors hover:border-[#60A5FA]/60"
              >
                View PDF
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
