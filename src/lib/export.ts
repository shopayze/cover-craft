import * as htmlToImage from "html-to-image";

/**
 * Capture a DOM node (the cover preview) as a high-resolution PNG and trigger
 * a download. Uses devicePixelRatio-independent pixelRatio for crisp exports.
 */
export async function exportCoverToPng(
  node: HTMLElement,
  fileName = "cover.png",
  pixelRatio = 2
): Promise<void> {
  // Wait for fonts to be ready so text renders correctly in the export.
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      /* ignore */
    }
  }

  const dataUrl = await htmlToImage.toPng(node, {
    pixelRatio,
    cacheBust: true,
    // Skip external font fetch retries; rely on already-loaded fonts.
    skipFonts: false,
  });

  const link = document.createElement("a");
  link.download = fileName;
  link.href = dataUrl;
  link.click();
}

/**
 * Also expose a blob version for preview/thumbnail generation if needed.
 */
export async function coverToPngBlob(
  node: HTMLElement,
  pixelRatio = 2
): Promise<string> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      /* ignore */
    }
  }
  return htmlToImage.toPng(node, { pixelRatio, cacheBust: true });
}
