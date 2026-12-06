import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Download, Share2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { fetchVerifiedResumeData, triggerBlobDownload } from '../utils/resumeDownload';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumePreviewModal({ isOpen, onClose }: ResumePreviewModalProps) {
  const [blob, setBlob] = useState<Blob | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1.2);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [canShareFile, setCanShareFile] = useState(false);
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    let activeLoadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    const loadPdf = async () => {
      setLoading(true);
      setError(null);
      setDownloadFeedback(null);

      try {
        const { buffer, blob: verifiedBlob } = await fetchVerifiedResumeData();
        if (cancelled) return;

        setBlob(verifiedBlob);

        if (typeof navigator !== 'undefined' && typeof navigator.canShare === 'function') {
          const testFile = new File([verifiedBlob], PROFILE.resumeFileName, {
            type: 'application/pdf',
          });
          setCanShareFile(navigator.canShare({ files: [testFile] }));
        }

        // Pass a fresh Uint8Array copy so PDF.js worker transfer doesn't detach the buffer
        const dataCopy = new Uint8Array(buffer.slice(0));
        activeLoadingTask = pdfjsLib.getDocument({ data: dataCopy });
        const loadedDoc = await activeLoadingTask.promise;

        if (cancelled) {
          await activeLoadingTask.destroy();
          return;
        }

        setPdfDoc(loadedDoc);
        setNumPages(loadedDoc.numPages);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load resume preview.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadPdf();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleKeyDown);
      if (activeLoadingTask) {
        activeLoadingTask.destroy().catch(() => {});
      }
      setPdfDoc(null);
      setNumPages(0);
    };
  }, [isOpen, onClose]);

  // Render pages onto canvases whenever pdfDoc, numPages, or scale changes
  useEffect(() => {
    if (!pdfDoc || numPages === 0) return;

    let cancelled = false;
    const activeTasks: RenderTask[] = [];

    const renderPages = async () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      for (let pageNumber = 1; pageNumber <= numPages; pageNumber++) {
        if (cancelled) break;
        const canvas = canvasRefs.current[pageNumber - 1];
        if (!canvas) continue;

        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) break;

        const viewport = page.getViewport({ scale });
        const context = canvas.getContext('2d');
        if (!context) continue;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        context.setTransform(dpr, 0, 0, dpr, 0, 0);

        const renderTask = page.render({
          canvasContext: context,
          viewport,
          canvas,
        });
        activeTasks.push(renderTask);

        try {
          await renderTask.promise;
        } catch {
          // Ignore cancelled render tasks
        }
      }
    };

    renderPages();

    return () => {
      cancelled = true;
      activeTasks.forEach((task) => {
        try {
          task.cancel();
        } catch {
          // Ignore cancellation errors
        }
      });
    };
  }, [pdfDoc, numPages, scale]);

  if (!isOpen) return null;

  const handleDownload = () => {
    if (!blob) return;
    triggerBlobDownload(blob, PROFILE.resumeFileName);
    setDownloadFeedback(
      'Download triggered. If your browser blocks downloads in preview mode, use Save / Share or your public Shared App URL.'
    );
  };

  const handleShare = async () => {
    if (!blob || typeof navigator.share !== 'function') return;
    try {
      const file = new File([blob], PROFILE.resumeFileName, {
        type: 'application/pdf',
      });
      await navigator.share({
        title: `${PROFILE.name} — Resume`,
        files: [file],
      });
    } catch {
      // User cancelled share sheet
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[rgba(148,163,184,0.22)] bg-[#0B101B] shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(148,163,184,0.14)] px-4 py-3.5 sm:px-5">
          <div>
            <h2 id="resume-modal-title" className="font-display text-base font-bold text-[#F8FAFC] sm:text-lg">
              {PROFILE.name} — Resume (PDF)
            </h2>
            <p className="font-mono text-xs text-[#9AA7BD]">
              {numPages > 0 ? `${numPages} pages · ` : ''}
              {PROFILE.resumeFileName}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Zoom Controls */}
            {numPages > 0 && (
              <div className="hidden items-center gap-1 rounded-lg border border-[rgba(148,163,184,0.2)] bg-[#0E1420] p-1 sm:flex">
                <button
                  type="button"
                  onClick={() => setScale((s) => Math.max(0.7, Number((s - 0.15).toFixed(2))))}
                  aria-label="Zoom out"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#CBD5E1] hover:bg-[#141C2C] hover:text-white"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="px-1.5 font-mono text-xs text-[#CBD5E1] tabular-nums">
                  {Math.round(scale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setScale((s) => Math.min(2.0, Number((s + 0.15).toFixed(2))))}
                  aria-label="Zoom in"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#CBD5E1] hover:bg-[#141C2C] hover:text-white"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
              </div>
            )}

            {blob && (
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#3B82F6] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </button>
            )}

            {canShareFile && blob && (
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.24)] bg-[#0E1420] px-3.5 py-2 text-xs font-medium text-[#E6EDF7] transition-colors hover:border-[#60A5FA]/60 whitespace-nowrap"
              >
                <Share2 className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                Save / Share
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.22)] bg-[#0E1420] text-[#CBD5E1] transition-colors hover:border-[#60A5FA] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {downloadFeedback && (
          <div className="border-b border-[rgba(148,163,184,0.14)] bg-[#0E1420] px-5 py-2 text-xs text-[#9AA7BD]">
            {downloadFeedback}
          </div>
        )}

        {/* Canvas PDF Pages Body */}
        <div className="flex-1 overflow-auto bg-[#080B12] p-4 sm:p-6">
          {loading && (
            <div className="flex h-full items-center justify-center text-sm text-[#9AA7BD]">
              Rendering resume pages...
            </div>
          )}

          {error && (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
              <p className="text-sm text-amber-300">{error}</p>
            </div>
          )}

          {!loading && !error && numPages > 0 && (
            <div className="mx-auto flex flex-col items-center gap-6">
              {Array.from({ length: numPages }, (_, idx) => (
                <div
                  key={idx}
                  className="max-w-full overflow-x-auto rounded-lg border border-[rgba(148,163,184,0.2)] bg-white shadow-xl"
                >
                  <canvas
                    ref={(el) => {
                      canvasRefs.current[idx] = el;
                    }}
                    className="block max-w-full h-auto"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
