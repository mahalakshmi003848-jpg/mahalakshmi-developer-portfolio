export type ResumeDownloadResult =
  | { status: 'downloaded' }
  | { status: 'missing'; message: string }
  | { status: 'error'; message: string };

/**
 * Attempts to download the real PDF at assetPath.
 * Inspects Content-Type so Vite's SPA HTML fallback is never falsely saved as a corrupt PDF.
 */
export async function downloadResumePdf(
  assetPath: string,
  fileName: string
): Promise<ResumeDownloadResult> {
  try {
    const response = await fetch(assetPath, { method: 'GET' });
    const contentType = response.headers.get('content-type') || '';

    if (!response.ok || !contentType.toLowerCase().includes('application/pdf')) {
      return {
        status: 'missing',
        message: `Resume PDF is not uploaded yet. Add your PDF at public${assetPath} to enable instant download.`,
      };
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);

    return { status: 'downloaded' };
  } catch {
    return {
      status: 'error',
      message: 'Unable to check resume file right now. Please try again shortly.',
    };
  }
}
