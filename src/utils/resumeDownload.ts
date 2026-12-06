import { PROFILE } from '../data/portfolioData';

export interface ResumeDownloadResult {
  ok: boolean;
  blob?: Blob;
  error?: string;
}

export interface VerifiedResumeData {
  buffer: ArrayBuffer;
  blob: Blob;
}

export async function fetchVerifiedResumeData(): Promise<VerifiedResumeData> {
  const response = await fetch(PROFILE.resumeUrl, {
    method: 'GET',
    credentials: 'same-origin',
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch resume (HTTP ${response.status})`);
  }

  const buffer = await response.arrayBuffer();
  const headerBytes = new Uint8Array(buffer.slice(0, 4));
  const isPdfHeader =
    headerBytes[0] === 0x25 && // %
    headerBytes[1] === 0x50 && // P
    headerBytes[2] === 0x44 && // D
    headerBytes[3] === 0x46;   // F

  if (!isPdfHeader) {
    throw new Error('The fetched file is not a valid PDF document.');
  }

  return {
    buffer,
    blob: new Blob([buffer], { type: 'application/pdf' }),
  };
}

export async function fetchVerifiedResumeBlob(): Promise<Blob> {
  const { blob } = await fetchVerifiedResumeData();
  return blob;
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Keep object URL alive long enough for slower mobile download managers
  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 60000);
}

export async function downloadResumePdf(): Promise<ResumeDownloadResult> {
  try {
    const blob = await fetchVerifiedResumeBlob();
    triggerBlobDownload(blob, PROFILE.resumeFileName);
    return { ok: true, blob };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to download the resume file.';
    return { ok: false, error: message };
  }
}

export async function downloadPublicAsset(url: string, filename: string): Promise<boolean> {
  try {
    const response = await fetch(url, {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
    });
    if (!response.ok) return false;
    const blob = await response.blob();
    triggerBlobDownload(blob, filename);
    return true;
  } catch {
    return false;
  }
}
