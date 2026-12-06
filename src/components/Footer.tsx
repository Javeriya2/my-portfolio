import { Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadPublicAsset } from '../utils/resumeDownload';

export default function Footer() {
  const handleDownloadThumbnail = () => {
    void downloadPublicAsset(
      '/assets/linkedin-portfolio-thumbnail.png',
      'Javeriya_Taj_Portfolio_LinkedIn_Thumbnail.png'
    );
  };

  return (
    <footer className="bg-[#080B12] py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-xs text-[#6C7A93] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-[#9AA7BD]">
            {PROFILE.name} · {PROFILE.title} · {PROFILE.shortLocation}
          </p>
          <button
            type="button"
            onClick={handleDownloadThumbnail}
            className="inline-flex items-center gap-1.5 text-xs text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            LinkedIn Thumbnail (1200×627)
          </button>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          <a href="#about" className="hover:text-[#CBD5E1]">
            About
          </a>
          <a href="#experience" className="hover:text-[#CBD5E1]">
            Experience
          </a>
          <a href="#deep-dives" className="hover:text-[#CBD5E1]">
            Deep Dives
          </a>
          <a href="#projects" className="hover:text-[#CBD5E1]">
            Projects
          </a>
          <a href="#skills" className="hover:text-[#CBD5E1]">
            Skills
          </a>
          <a href="#education" className="hover:text-[#CBD5E1]">
            Education
          </a>
          <a href="#mindset" className="hover:text-[#CBD5E1]">
            Mindset
          </a>
          <a href="#contact" className="hover:text-[#CBD5E1]">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
