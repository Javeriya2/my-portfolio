import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  Play,
} from 'lucide-react';
import { OTHER_PROJECTS, SMART_GPAY_PROJECT } from '../data/portfolioData';
import SmartGpayDetailModal from './SmartGpayDetailModal';

export default function ProjectsSection() {
  const [selectedNodeId, setSelectedNodeId] = useState(
    SMART_GPAY_PROJECT.architectureNodes[0].id
  );
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const activeNode =
    SMART_GPAY_PROJECT.architectureNodes.find((n) => n.id === selectedNodeId) ??
    SMART_GPAY_PROJECT.architectureNodes[0];

  return (
    <section id="projects" className="border-b border-[rgba(148,163,184,0.14)] bg-[#0B0F18]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#60A5FA]">Featured Work</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Personal &amp; Backend Engineering Projects
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9AA7BD] sm:text-base">
            End-to-end systems demonstrating Spring Boot architecture, relational data modeling,
            structured LLM intent parsing, and cloud deployment.
          </p>
        </div>

        {/* Featured Project: Smart GPay */}
        <article className="mt-10 rounded-xl border border-[rgba(59,130,246,0.28)] bg-[#0E1420] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9AA7BD]">
                <span className="font-mono font-semibold text-[#60A5FA]">Featured Project</span>
                <span aria-hidden="true">·</span>
                <span>Patchamomma 2026</span>
                <span aria-hidden="true">·</span>
                <span>Simulated Payment Workflow</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                {SMART_GPAY_PROJECT.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {SMART_GPAY_PROJECT.overview}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3 lg:flex-col lg:items-end">
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0"
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                Open Full Case Study
              </button>
            </div>
          </div>

          {/* Tech Stack Strip (Unboxed) */}
          <div className="mt-6 border-y border-[rgba(148,163,184,0.14)] py-3.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-[#E2E8F0]">
              <span className="text-[#6C7A93]">Stack:</span>
              {SMART_GPAY_PROJECT.techStack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span>{tech}</span>
                  {idx < SMART_GPAY_PROJECT.techStack.length - 1 && (
                    <span aria-hidden="true" className="text-[#475569]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Conceptual Architecture Preview */}
          <div className="mt-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                Conceptual Architecture &amp; Data Flow
              </h4>
              <span className="text-xs text-[#9AA7BD]">
                Click a component to inspect its role
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#080B12] p-4">
              {SMART_GPAY_PROJECT.architectureNodes.map((node, idx) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <div key={node.id} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      aria-pressed={isSelected}
                      className={`min-h-[52px] rounded-lg border px-3 py-2 text-left transition-colors ${
                        isSelected
                          ? 'border-[#60A5FA] bg-[#162238] text-white'
                          : 'border-[rgba(148,163,184,0.18)] bg-[#0E1420] text-[#CBD5E1] hover:border-[#60A5FA]/50'
                      }`}
                    >
                      <div className="text-xs font-semibold">{node.label}</div>
                      <div className="mt-0.5 font-mono text-[11px] text-[#9AA7BD]">
                        {node.sublabel}
                      </div>
                    </button>
                    {idx < SMART_GPAY_PROJECT.architectureNodes.length - 1 && (
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#475569]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-3 rounded-lg border border-[rgba(148,163,184,0.14)] bg-[#080B12] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#F8FAFC]">{activeNode.label}</span>
                <span className="font-mono text-xs text-[#60A5FA]">{activeNode.sublabel}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                {activeNode.role}
              </p>
            </div>
          </div>

          {/* Key Features + Implementation Summary */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-[#9AA7BD]">
                Key Engineering Highlights
              </h4>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                {SMART_GPAY_PROJECT.keyFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#60A5FA] mt-0.5">0{idx + 1}</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#080B12] p-5">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#9AA7BD]">
                  Verified Project Links &amp; Scope Notice
                </h4>
                <div className="mt-3 flex items-start gap-2.5 text-xs leading-relaxed text-amber-200/90">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <p>{SMART_GPAY_PROJECT.disclaimer}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={SMART_GPAY_PROJECT.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#3B82F6]/50 bg-[#142038] px-3.5 py-2 text-xs font-medium text-[#E6EDF7] transition-colors hover:bg-[#1C2D4D] whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                  Live Application
                </a>

                <a
                  href={SMART_GPAY_PROJECT.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.22)] bg-[#0E1420] px-3.5 py-2 text-xs font-medium text-[#E6EDF7] transition-colors hover:border-[#60A5FA]/50 whitespace-nowrap shrink-0"
                >
                  <Github className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                  GitHub Repository
                </a>

                <a
                  href={SMART_GPAY_PROJECT.links.demoVideo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.22)] bg-[#0E1420] px-3.5 py-2 text-xs font-medium text-[#E6EDF7] transition-colors hover:border-[#8B5CF6]/50 whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                  Demo Video
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Other Projects: Food Recipe Web Application */}
        <div className="mt-8">
          {OTHER_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#0E1420] p-6 sm:p-7"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9AA7BD]">
                    <span className="font-mono text-[#A78BFA]">{project.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>Full-Stack Java MVC</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#F8FAFC]">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1]">
                    {project.summary}
                  </p>
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded-lg border border-[rgba(148,163,184,0.24)] bg-[#080B12] px-4 py-2 text-xs font-medium text-[#E6EDF7] transition-colors hover:border-[#60A5FA]/60 whitespace-nowrap"
                >
                  <Github className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  View Repository
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[rgba(148,163,184,0.14)] pt-4 md:grid-cols-12">
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#9AA7BD] sm:text-sm md:col-span-8">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx}>· {highlight}</li>
                  ))}
                </ul>

                <div className="flex flex-col justify-between gap-2 md:col-span-4 md:text-right">
                  <div className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs text-[#CBD5E1] md:justify-end">
                    {project.stack.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span>{tech}</span>
                        {idx < project.stack.length - 1 && (
                          <span aria-hidden="true" className="text-[#475569]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-[#6C7A93]">{project.livePlaceholderNote}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <SmartGpayDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
      />
    </section>
  );
}
