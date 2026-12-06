import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Layers, ShieldCheck } from 'lucide-react';
import { DEEP_DIVE_CASE_STUDIES } from '../data/deepDivesData';
import QueryOptimizationVisual from './QueryOptimizationVisual';

export default function DeepDivesSection() {
  const [activeId, setActiveId] = useState<string>(DEEP_DIVE_CASE_STUDIES[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    DEEP_DIVE_CASE_STUDIES[0].nodes[0].id
  );
  const [diagramMode, setDiagramMode] = useState<'interactive' | 'static'>('interactive');
  const [showLearningsAndConsiderations, setShowLearningsAndConsiderations] = useState(true);

  const activeCase =
    DEEP_DIVE_CASE_STUDIES.find((c) => c.id === activeId) ?? DEEP_DIVE_CASE_STUDIES[0];

  const activeNode =
    activeCase.nodes.find((n) => n.id === selectedNodeId) ?? activeCase.nodes[0];

  const handleSelectCase = (caseId: string) => {
    setActiveId(caseId);
    const nextCase = DEEP_DIVE_CASE_STUDIES.find((c) => c.id === caseId);
    if (nextCase && nextCase.nodes.length > 0) {
      setSelectedNodeId(nextCase.nodes[0].id);
    }
  };

  return (
    <section id="deep-dives" className="border-b border-[rgba(148,163,184,0.14)] bg-[#080B12]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#60A5FA]">
            Engineering Deep Dives
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Backend Architecture, Data Synchronization &amp; Debugging Case Studies
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9AA7BD] sm:text-base">
            Explore seven backend engineering case studies spanning REST services, search
            synchronization, Hibernate interceptors, SQL optimization, scheduling, workflows, and
            production diagnostics. Every study separates verified production work from sanitized
            educational diagrams.
          </p>
        </div>

        {/* Case Study Selector Grid / Tabs */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Rail Selector */}
          <div
            role="tablist"
            aria-label="Engineering case studies"
            className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {DEEP_DIVE_CASE_STUDIES.map((study) => {
              const isSelected = study.id === activeCase.id;
              return (
                <button
                  key={study.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCase(study.id)}
                  className={`flex min-h-[52px] shrink-0 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors duration-150 lg:w-full ${
                    isSelected
                      ? 'border-[#3B82F6]/60 bg-[#141C2C] text-[#F8FAFC]'
                      : 'border-[rgba(148,163,184,0.14)] bg-[#0E1420] text-[#9AA7BD] hover:border-[rgba(148,163,184,0.3)] hover:text-[#E6EDF7]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#60A5FA]' : 'text-[#6C7A93]'
                      }`}
                    >
                      {study.code}.
                    </span>
                    <span className="text-sm font-medium whitespace-nowrap lg:whitespace-normal">
                      {study.shortTitle}
                    </span>
                  </div>
                  <ArrowRight
                    className={`hidden h-4 w-4 shrink-0 lg:block ${
                      isSelected ? 'text-[#60A5FA]' : 'text-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detail Workspace */}
          <div
            role="tabpanel"
            aria-label={activeCase.title}
            className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#0E1420] p-6 sm:p-8 lg:col-span-8"
          >
            {/* Header & Unboxed Metadata */}
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9AA7BD]">
                <span className="font-mono font-semibold text-[#60A5FA]">
                  Case Study {activeCase.code}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeCase.scopeType}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]">
                {activeCase.title}
              </h3>

              {/* Technologies Involved */}
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#9AA7BD]">
                <span className="text-[#6C7A93]">Stack:</span>
                {activeCase.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2 text-[#CBD5E1]">
                    <span>{tech}</span>
                    {idx < activeCase.technologies.length - 1 && (
                      <span aria-hidden="true" className="text-[#475569]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Verified Scope vs Illustrative Boundary */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[rgba(59,130,246,0.28)] bg-[#080B12] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#60A5FA]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Verified Production Scope</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                  {activeCase.verifiedScope}
                </p>
              </div>
              <div className="rounded-lg border border-[rgba(139,92,246,0.28)] bg-[#080B12] p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#A78BFA]">
                  <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Sanitized &amp; Illustrative Boundary</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9AA7BD]">
                  {activeCase.illustrativeScope}
                </p>
              </div>
            </div>

            {/* Problem & Context */}
            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[rgba(148,163,184,0.14)] pt-6 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#9AA7BD]">
                  Problem Statement
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                  {activeCase.problemStatement}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#9AA7BD]">
                  Technical Context
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {activeCase.technicalContext}
                </p>
              </div>
            </div>

            {/* Architecture Diagram: Interactive vs Static Toggle */}
            <div className="mt-7 border-t border-[rgba(148,163,184,0.14)] pt-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                    Architecture Flow
                  </h4>
                  <p className="text-xs text-[#9AA7BD]">
                    {diagramMode === 'interactive'
                      ? 'Select any component node below to inspect its responsibilities.'
                      : 'Static end-to-end pipeline overview for quick scanning.'}
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Architecture diagram mode"
                  className="inline-flex items-center gap-1 self-start rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#080B12] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setDiagramMode('interactive')}
                    className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      diagramMode === 'interactive'
                        ? 'bg-[#3B82F6] text-white'
                        : 'text-[#9AA7BD] hover:text-white'
                    }`}
                  >
                    Interactive Diagram
                  </button>
                  <button
                    type="button"
                    onClick={() => setDiagramMode('static')}
                    className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      diagramMode === 'static'
                        ? 'bg-[#3B82F6] text-white'
                        : 'text-[#9AA7BD] hover:text-white'
                    }`}
                  >
                    Static Overview
                  </button>
                </div>
              </div>

              {diagramMode === 'interactive' ? (
                <div className="mt-4 space-y-4">
                  {/* Clickable Nodes Row */}
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#080B12] p-4">
                    {activeCase.nodes.map((node, idx) => {
                      const isNodeSelected = node.id === activeNode.id;
                      return (
                        <div key={node.id} className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedNodeId(node.id)}
                            aria-pressed={isNodeSelected}
                            className={`min-h-[56px] rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                              isNodeSelected
                                ? 'border-[#60A5FA] bg-[#162238] text-white'
                                : 'border-[rgba(148,163,184,0.18)] bg-[#0E1420] text-[#CBD5E1] hover:border-[#60A5FA]/50'
                            }`}
                          >
                            <div className="text-xs font-semibold leading-tight">{node.label}</div>
                            <div className="mt-0.5 font-mono text-[11px] text-[#9AA7BD]">
                              {node.sublabel}
                            </div>
                          </button>
                          {idx < activeCase.nodes.length - 1 && (
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-[#475569]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Selected Node Inspector */}
                  <div className="rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#080B12] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-[#F8FAFC]">
                        {activeNode.label}
                      </span>
                      <span className="font-mono text-xs text-[#60A5FA]">
                        {activeNode.sublabel}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#CBD5E1]">{activeNode.role}</p>
                    <ul className="mt-2.5 space-y-1 text-xs text-[#9AA7BD]">
                      {activeNode.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-1 text-[#60A5FA]">
                            ·
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                /* Static Flow Diagram */
                <div className="mt-4 rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#080B12] p-5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#E2E8F0]">
                    {activeCase.staticFlow.map((step, idx) => (
                      <div key={step} className="flex items-center gap-2">
                        <span className="rounded-md border border-[rgba(148,163,184,0.2)] bg-[#0E1420] px-3 py-2">
                          {step}
                        </span>
                        {idx < activeCase.staticFlow.length - 1 && (
                          <span aria-hidden="true" className="text-[#60A5FA]">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Optional Query Comparison for Case Study D */}
            {activeCase.hasQueryComparison && (
              <div className="mt-6">
                <QueryOptimizationVisual />
              </div>
            )}

            {/* Implementation Approach */}
            <div className="mt-7 border-t border-[rgba(148,163,184,0.14)] pt-6">
              <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                Implementation Approach
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                {activeCase.implementationApproach.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#60A5FA] tabular-nums mt-1">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expandable Considerations & What I Learned */}
            <div className="mt-7 border-t border-[rgba(148,163,184,0.14)] pt-5">
              <button
                type="button"
                onClick={() => setShowLearningsAndConsiderations((prev) => !prev)}
                aria-expanded={showLearningsAndConsiderations}
                className="flex min-h-[40px] w-full items-center justify-between text-left text-sm font-semibold text-[#F8FAFC] hover:text-[#60A5FA]"
              >
                <span>Engineering Considerations &amp; Key Takeaways</span>
                {showLearningsAndConsiderations ? (
                  <ChevronUp className="h-4 w-4 text-[#9AA7BD]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#9AA7BD]" aria-hidden="true" />
                )}
              </button>

              {showLearningsAndConsiderations && (
                <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h5 className="text-xs font-semibold text-[#9AA7BD]">
                      Important Engineering Considerations
                    </h5>
                    <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                      {activeCase.considerations.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-[#8B5CF6]">
                            ·
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg border border-[rgba(148,163,184,0.14)] bg-[#080B12] p-4">
                    <h5 className="text-xs font-semibold text-[#60A5FA]">What I Learned</h5>
                    <p className="mt-2 text-xs leading-relaxed text-[#E2E8F0] sm:text-sm">
                      {activeCase.whatILearned}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
