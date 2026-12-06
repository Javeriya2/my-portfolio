/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import DeepDivesSection from './components/DeepDivesSection';
import EducationAndMindset from './components/EducationAndMindset';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import ResumePreviewModal from './components/ResumePreviewModal';
import SkillsSection from './components/SkillsSection';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#080B12] text-[#E6EDF7]">
      <Navbar onOpenResumePreview={() => setResumeModalOpen(true)} />
      <main>
        <Hero onOpenResumePreview={() => setResumeModalOpen(true)} />
        <AboutSection />
        <ExperienceSection />
        <DeepDivesSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationAndMindset />
        <ContactSection onOpenResumePreview={() => setResumeModalOpen(true)} />
      </main>
      <Footer />
      <ResumePreviewModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
