import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Github,
  Image as ImageIcon,
  Play,
  X,
} from 'lucide-react';
import { SMART_GPAY_PROJECT } from '../data/portfolioData';

interface SmartGpayDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SmartGpayDetailModal({ isOpen, onClose }: SmartGpayDetailModalProps) {
  const [selectedNodeId, setSelectedNodeId] = useState(
    SMART_GPAY_PROJECT.architectureNodes[0].id
  );
  const [selectedSampleIdx, setSelectedSampleIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedNode =
    SMART_GPAY_PROJECT.architectureNodes.find((n) => n.id === selectedNodeId) ??
    SMART_GPAY_PROJECT.architectureNodes[0];

  const activeSample = SMART_GPAY_PROJECT.intentSamples[selectedSampleIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="smart-gpay-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative my-auto w-full max-w-5xl rounded-xl border border-[rgba(148,163,184,0.22)] bg-[#0B101B] p-6 shadow-2xl sm:p-8">
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(148,163,184,0.14)] pb-5">
          <div>
            <p className="font-mono text-xs text-[#60A5FA]">{SMART_GPAY_PROJECT.subtitle}</p>
            <h2
              id="smart-gpay-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
            >
              {SMART_GPAY_PROJECT.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Smart GPay project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.22)] bg-[#0E1420] text-[#CBD5E1] transition-colors hover:border-[#60A5FA] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Simulated Workflow Notice */}
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/[0.06] p-4 text-xs leading-relaxed text-amber-200 sm:text-sm">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
          <p>{SMART_GPAY_PROJECT.disclaimer}</p>
        </div>

        {/* Links Bar */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={SMART_GPAY_PROJECT.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] sm:text-sm whitespace-nowrap shrink-0"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Open Live Project
          </a>

          <a
            href={SMART_GPAY_PROJECT.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.24)] bg-[#0E1420] px-4 py-2 text-xs font-medium text-[#E6EDF7] transition-colors hover:border-[#60A5FA]/60 sm:text-sm whitespace-nowrap shrink-0"
          >
            <Github className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
            Explore Source Code
          </a>

          <a
            href={SMART_GPAY_PROJECT.links.demoVideo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.24)] bg-[#0E1420] px-4 py-2 text-xs font-medium text-[#E6EDF7] transition-colors hover:border-[#8B5CF6]/60 sm:text-sm whitespace-nowrap shrink-0"
          >
            <Play className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            Watch Demo Video
          </a>
        </div>

        {/* Overview & Problem */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#60A5FA]">
              Project Overview
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
              {SMART_GPAY_PROJECT.overview}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#60A5FA]">
              Problem It Addresses
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
              {SMART_GPAY_PROJECT.problem}
            </p>
          </div>
        </div>

        {/* Interactive Conceptual Architecture Diagram */}
        <div className="mt-8 border-t border-[rgba(148,163,184,0.14)] pt-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
              Conceptual System Architecture
            </h3>
            <span className="text-xs text-[#9AA7BD]">
              Click any node to inspect component boundaries
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#080B12] p-4">
            {SMART_GPAY_PROJECT.architectureNodes.map((node, idx) => {
              const active = node.id === selectedNode.id;
              return (
                <div key={node.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={active}
                    className={`min-h-[54px] rounded-lg border px-3 py-2 text-left transition-colors ${
                      active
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
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-3 rounded-lg border border-[rgba(148,163,184,0.16)] bg-[#0E1420] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-sm font-semibold text-[#F8FAFC]">
                {selectedNode.label}
              </span>
              <span className="font-mono text-xs text-[#60A5FA]">{selectedNode.sublabel}</span>
            </div>
            <p className="mt-1.5 text-sm text-[#CBD5E1]">{selectedNode.role}</p>
            <ul className="mt-2 space-y-1 text-xs text-[#9AA7BD]">
              {selectedNode.details.map((detail, i) => (
                <li key={i}>· {detail}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Conversational Intent to Structured ResponseSchema Walkthrough */}
        <div className="mt-8 border-t border-[rgba(148,163,184,0.14)] pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                Natural Language Intent → Vertex AI ResponseSchema
              </h3>
              <p className="text-xs text-[#9AA7BD]">
                Illustrative structured parsing and fallback validation flow
              </p>
            </div>

            <div className="flex gap-2">
              {SMART_GPAY_PROJECT.intentSamples.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedSampleIdx(idx)}
                  className={`min-h-[34px] rounded-md border px-3 py-1 text-xs font-medium transition-colors ${
                    selectedSampleIdx === idx
                      ? 'border-[#3B82F6] bg-[#3B82F6] text-white'
                      : 'border-[rgba(148,163,184,0.2)] bg-[#0E1420] text-[#9AA7BD] hover:text-white'
                  }`}
                >
                  {idx === 0 ? 'Valid Request' : 'Fallback Case'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-lg border border-[rgba(148,163,184,0.16)] bg-[#080B12] p-4">
              <p className="font-mono text-xs text-[#60A5FA]">User Natural Language Prompt</p>
              <p className="mt-2 rounded-md border border-[rgba(148,163,184,0.14)] bg-[#0E1420] p-3 text-sm text-[#F8FAFC]">
                &ldquo;{activeSample.prompt}&rdquo;
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#9AA7BD]">
                {activeSample.validationNote}
              </p>
            </div>

            <div className="rounded-lg border border-[rgba(148,163,184,0.16)] bg-[#080B12] p-4">
              <p className="font-mono text-xs text-[#A78BFA]">
                Validated Structured Output (ResponseSchema)
              </p>
              <pre className="mt-2 overflow-x-auto rounded-md bg-[#05070C] p-3 font-mono text-xs leading-relaxed text-[#E2E8F0]">
                {activeSample.parsedJson}
              </pre>
            </div>
          </div>
        </div>

        {/* Implementation Pillars */}
        <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[rgba(148,163,184,0.14)] pt-6 md:grid-cols-3">
          {SMART_GPAY_PROJECT.implementationPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-lg border border-[rgba(148,163,184,0.14)] bg-[#0E1420] p-4"
            >
              <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                {pillar.title}
              </h4>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#9AA7BD]">
                {pillar.points.map((pt, i) => (
                  <li key={i}>· {pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Screenshots Editable Placeholder Slot */}
        <div className="mt-8 border-t border-[rgba(148,163,184,0.14)] pt-6">
          <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
            Application Screenshots &amp; Demo Walkthrough
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col justify-between rounded-lg border border-dashed border-[rgba(148,163,184,0.28)] bg-[#080B12] p-5">
              <div className="flex items-start gap-3">
                <ImageIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#6C7A93]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-[#CBD5E1]">
                    Screenshots Placeholder (Not Supplied in Source Material)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9AA7BD]">
                    Add verified UI screenshots of Smart GPay to{' '}
                    <code className="text-[#E2E8F0]">public/assets/</code> and link them in{' '}
                    <code className="text-[#E2E8F0]">src/data/portfolioData.ts</code>.
                  </p>
                </div>
              </div>
            </div>

            <a
              href={SMART_GPAY_PROJECT.links.demoVideo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0E1420] p-5 transition-colors hover:border-[#8B5CF6]/60"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-[#A78BFA]">
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Recorded Walkthrough on YouTube</span>
              </div>
              <p className="mt-2 font-display text-base font-semibold text-[#F8FAFC]">
                Watch Smart GPay Demo Video
              </p>
              <p className="mt-1 font-mono text-xs text-[#9AA7BD] break-all">
                {SMART_GPAY_PROJECT.links.demoVideo}
              </p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
