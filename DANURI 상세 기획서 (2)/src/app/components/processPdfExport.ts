// processPdfExport.ts
// Renders each process slide off-screen, captures with html2canvas, and compiles into a PDF.

import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { PROCESS_SLIDES } from "./ProcessViewer";

const PROC_W = 2353;
const PROC_H = 1508;
const FIGMA_SIDEBAR_W = 326;

export type PdfProgress = {
  current: number;
  total: number;
  label: string;
};

function sleep(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}

/**
 * Split a box-shadow value by commas that are NOT inside parentheses.
 * e.g. "rgba(0,0,0,0.1) 0px 4px 6px, rgba(0,0,0,0.05) 0px 1px 3px"
 *   → ["rgba(0,0,0,0.1) 0px 4px 6px", "rgba(0,0,0,0.05) 0px 1px 3px"]
 */
function splitShadowLayers(value: string): string[] {
  const layers: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of value) {
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      if (cur.trim()) layers.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) layers.push(cur.trim());
  return layers;
}

/**
 * Normalise a single box-shadow layer so that the color token
 * always appears LAST — which is the format html2canvas expects.
 * Chrome returns computed box-shadow with color FIRST,
 * causing html2canvas to fail with "Error parsing color: unknown format".
 */
function normaliseShadowLayer(layer: string): string {
  // Match color at the start of the layer: rgb(...) or rgba(...)
  const m = layer.match(/^(rgba?\([^)]+\))\s+(.+)$/i);
  if (m) {
    // Re-assemble as "offsets color"
    return `${m[2]} ${m[1]}`;
  }
  return layer;
}

/**
 * Normalise all layers of a box-shadow value for html2canvas compatibility.
 */
function normaliseBoxShadow(value: string): string {
  if (!value || value === "none") return value;
  return splitShadowLayers(value).map(normaliseShadowLayer).join(", ");
}

/**
 * Convert any valid CSS color string (including oklch) to a hex string
 * by drawing it on a 1×1 canvas and reading the pixel.
 * The browser's canvas API handles oklch natively; this gives us an rgb value
 * that html2canvas can parse.
 */
const colorConvertCache = new Map<string, string>();

function cssColorToHex(color: string): string {
  if (colorConvertCache.has(color)) return colorConvertCache.get(color)!;

  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext("2d")!;
    // Reset to transparent first
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    const hex = `#${r.toString(16).padStart(2, "0")}${g
      .toString(16)
      .padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
    colorConvertCache.set(color, hex);
    return hex;
  } catch {
    return "#888888";
  }
}

/**
 * Replace every `oklch(...)` occurrence in a CSS string with its
 * browser-computed hex equivalent (via canvas).
 */
function replaceOklchInCss(css: string): string {
  return css.replace(/oklch\([^)]+\)/g, (match) => cssColorToHex(match));
}

/**
 * Patch the cloned document so that html2canvas never encounters an oklch value.
 *
 * Strategy:
 * 1. Replace oklch in every existing <style> element.
 * 2. Fetch every <link rel="stylesheet"> (same-origin in Vite dev/prod),
 *    replace oklch in the fetched text, and inject it as a <style> element
 *    while removing the original <link>.
 * 3. Walk all elements and replace oklch in inline `style` attributes.
 * 4. Inject a global style that sets box-shadow: none !important.
 *    Chrome always serialises computed box-shadow with the colour token FIRST
 *    (e.g. "rgba(0,0,0,0.1) 0px 4px 6px"), but html2canvas 1.4.x expects the
 *    colour LAST and cannot re-parse Chrome's format — even if we try to fix it
 *    via inline styles, Chrome re-normalises the value back on read.
 *    Suppressing box-shadows is the only reliable fix; they add no value in PDF.
 */
async function patchOklchInDocument(doc: Document): Promise<void> {
  // 1. Patch inline <style> tags
  for (const el of Array.from(doc.querySelectorAll("style"))) {
    if (el.textContent?.includes("oklch")) {
      el.textContent = replaceOklchInCss(el.textContent);
    }
  }

  // 2. Fetch and patch <link rel="stylesheet">
  const linkEls = Array.from(
    doc.querySelectorAll('link[rel="stylesheet"]')
  ) as HTMLLinkElement[];

  await Promise.all(
    linkEls.map(async (link) => {
      try {
        const resp = await fetch(link.href);
        const css = await resp.text();
        const patched = css.includes("oklch") ? replaceOklchInCss(css) : css;
        const style = doc.createElement("style");
        style.textContent = patched;
        link.parentNode?.insertBefore(style, link);
        link.remove();
      } catch (err) {
        console.warn("Could not fetch/patch stylesheet:", link.href, err);
      }
    })
  );

  // 3. Patch inline style attributes on every element
  for (const el of Array.from(doc.querySelectorAll("[style]")) as HTMLElement[]) {
    const styleAttr = el.getAttribute("style") ?? "";
    if (styleAttr.includes("oklch")) {
      el.setAttribute("style", replaceOklchInCss(styleAttr));
    }
  }

  // 4. Suppress all box-shadows globally.
  //    Chrome serialises computed box-shadow as "color offset blur …" (colour first),
  //    but html2canvas 1.4.x expects "offset blur … color" (colour last).
  //    Setting el.style.boxShadow doesn't help because Chrome re-normalises
  //    the value to colour-first when html2canvas reads getComputedStyle().
  //    Injecting `box-shadow: none !important` is the only reliable workaround.
  const suppressStyle = doc.createElement("style");
  suppressStyle.textContent =
    "*, *::before, *::after { box-shadow: none !important; }";
  (doc.head ?? doc.documentElement).appendChild(suppressStyle);
}

/** Wait until all <img> elements inside el have loaded (or errored). */
function waitForImages(el: HTMLElement): Promise<void> {
  const imgs = Array.from(el.querySelectorAll("img")) as HTMLImageElement[];
  if (imgs.length === 0) return Promise.resolve();
  return Promise.all(
    imgs.map(
      (img) =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>((res) => {
              img.onload = () => res();
              img.onerror = () => res();
            })
    )
  ).then(() => undefined);
}

export async function exportProcessPdf(
  onProgress: (p: PdfProgress) => void
): Promise<void> {
  const total = PROCESS_SLIDES.length;

  const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const pdfW = pdf.internal.pageSize.getWidth();  // 297 mm
  const pdfH = pdf.internal.pageSize.getHeight(); // 210 mm

  // Off-screen host: opacity:0 (NOT visibility:hidden — html2canvas skips invisible elements)
  const host = document.createElement("div");
  host.style.cssText = [
    "position:fixed",
    "left:0",
    "top:0",
    "z-index:9999",
    "opacity:0",
    "pointer-events:none",
    `width:${PROC_W}px`,
    `height:${PROC_H}px`,
    "overflow:hidden",
    "background:white",
  ].join(";");
  document.body.appendChild(host);

  try {
    for (let i = 0; i < PROCESS_SLIDES.length; i++) {
      const slide = PROCESS_SLIDES[i];
      onProgress({ current: i + 1, total, label: slide.title });

      // Slide 0 (개요) has no Figma sidebar; others clip 326 px from left
      const clipLeft = i === 0 ? 0 : FIGMA_SIDEBAR_W;
      const contentW = PROC_W - clipLeft;

      // Clear previous render
      host.innerHTML = "";

      const inner = document.createElement("div");
      inner.style.cssText = [
        "position:absolute",
        `left:${-clipLeft}px`,
        "top:0",
        `width:${PROC_W}px`,
        `height:${PROC_H}px`,
      ].join(";");
      host.appendChild(inner);

      // Render the React component
      const root = createRoot(inner);
      root.render(createElement(slide.Component));

      // Wait for React + Tailwind + images
      await sleep(900);
      await waitForImages(host);
      await sleep(200);

      // Capture
      const canvas = await html2canvas(host, {
        width: contentW,
        height: PROC_H,
        // Scroll the capture window so we see content from x=0 (already shifted by clipLeft)
        scrollX: 0,
        scrollY: 0,
        x: 0,
        y: 0,
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: "#ffffff",
        // onclone: async callback — fetch & patch all stylesheets so no oklch reaches the parser
        onclone: async (_clonedDoc: Document) => {
          await patchOklchInDocument(_clonedDoc);
        },
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.92);

      // Fit into A4 landscape preserving aspect ratio
      const imgAspect = contentW / PROC_H;
      const pageAspect = pdfW / pdfH;
      let drawW: number, drawH: number, drawX: number, drawY: number;
      if (imgAspect > pageAspect) {
        drawW = pdfW;
        drawH = pdfW / imgAspect;
        drawX = 0;
        drawY = (pdfH - drawH) / 2;
      } else {
        drawH = pdfH;
        drawW = pdfH * imgAspect;
        drawX = (pdfW - drawW) / 2;
        drawY = 0;
      }

      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, "JPEG", drawX, drawY, drawW, drawH);

      // Unmount React
      root.unmount();
    }
  } finally {
    if (document.body.contains(host)) {
      document.body.removeChild(host);
    }
  }

  pdf.save("프로세스_정의서.pdf");
}