import { PDFDocument, degrees } from 'pdf-lib';

function downloadBytes(bytes, filename, mime = 'application/pdf') {
  const blob = new Blob([bytes], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function mergePdfs(files) {
  const merged = await PDFDocument.create();
  for (const file of files) {
    const buf = await file.arrayBuffer();
    const src = await PDFDocument.load(buf, { ignoreEncryption: true });
    const pages = await merged.copyPages(src, src.getPageIndices());
    pages.forEach((p) => merged.addPage(p));
  }
  const bytes = await merged.save();
  downloadBytes(bytes, 'merged.pdf');
  return { pages: merged.getPageCount(), bytes: bytes.byteLength };
}

export async function splitPdf(file, pageRangeStr) {
  const buf = await file.arrayBuffer();
  const src = await PDFDocument.load(buf, { ignoreEncryption: true });
  const total = src.getPageCount();
  const indices = new Set();
  for (const part of String(pageRangeStr || `1-${total}`).split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const range = trimmed.split('-').map((n) => parseInt(n.trim(), 10));
    if (range.length === 1 && range[0] >= 1 && range[0] <= total) {
      indices.add(range[0] - 1);
    } else if (range.length === 2 && !Number.isNaN(range[0]) && !Number.isNaN(range[1])) {
      const start = Math.max(1, Math.min(range[0], range[1]));
      const end = Math.min(total, Math.max(range[0], range[1]));
      for (let i = start; i <= end; i += 1) indices.add(i - 1);
    }
  }
  const selected = [...indices].sort((a, b) => a - b);
  if (selected.length === 0) throw new Error(`Enter valid page numbers between 1 and ${total}.`);

  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, selected);
  pages.forEach((p) => out.addPage(p));
  const bytes = await out.save();
  downloadBytes(bytes, `extracted-pages.pdf`);
  return { pages: selected.length, bytes: bytes.byteLength };
}

export async function rotatePdf(file, angleDeg = 90) {
  const buf = await file.arrayBuffer();
  const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
  for (const page of doc.getPages()) {
    page.setRotation(degrees((page.getRotation().angle + angleDeg) % 360));
  }
  const bytes = await doc.save();
  downloadBytes(bytes, `rotated-${angleDeg}.pdf`);
  return { pages: doc.getPageCount(), bytes: bytes.byteLength };
}

export async function imagesToPdf(files) {
  const doc = await PDFDocument.create();
  for (const file of files) {
    const buf = await file.arrayBuffer();
    let img;
    if (file.type === 'image/png') {
      img = await doc.embedPng(buf);
    } else {
      img = await doc.embedJpg(buf);
    }
    const { width, height } = img.scale(1);
    const page = doc.addPage([width, height]);
    page.drawImage(img, { x: 0, y: 0, width, height });
  }
  const bytes = await doc.save();
  downloadBytes(bytes, 'images.pdf');
  return { pages: doc.getPageCount(), bytes: bytes.byteLength };
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not decode image. Use JPG, PNG, or WebP.'));
    };
    img.src = url;
  });
}

function canvasToBlob(canvas, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
}

export async function compressImageToKb(file, targetKb = 200) {
  const img = await loadImage(file);
  const targetBytes = Math.max(10, Number(targetKb) || 200) * 1024;
  let scale = 1;
  let bestBlob = null;

  for (let pass = 0; pass < 5; pass += 1) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(120, Math.round(img.width * scale));
    canvas.height = Math.max(120, Math.round(img.height * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // Binary search JPEG quality between 0.15 and 0.95
    let lo = 0.15;
    let hi = 0.95;
    for (let i = 0; i < 8; i += 1) {
      const mid = (lo + hi) / 2;
      const blob = await canvasToBlob(canvas, mid);
      if (blob.size <= targetBytes) {
        bestBlob = blob;
        lo = mid;
      } else {
        hi = mid;
      }
    }
    if (bestBlob && bestBlob.size <= targetBytes) break;
    scale *= 0.78;
    if (!bestBlob) bestBlob = await canvasToBlob(canvas, 0.15);
  }

  const outName = file.name.replace(/\.[^.]+$/, '') + `-under-${targetKb}kb.jpg`;
  const url = URL.createObjectURL(bestBlob);
  return { blob: bestBlob, url, filename: outName, sizeBytes: bestBlob.size, origBytes: file.size };
}

export async function makePassportPhoto(file, spec, { zoom = 1, offsetY = 0, makePrintSheet = false } = {}) {
  const img = await loadImage(file);
  const dpi = 300;
  const pxW = Math.round((spec.widthMm / 25.4) * dpi);
  const pxH = Math.round((spec.heightMm / 25.4) * dpi);

  const single = document.createElement('canvas');
  single.width = pxW;
  single.height = pxH;
  const ctx = single.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, pxW, pxH);

  const cover = Math.max(pxW / img.width, pxH / img.height) * zoom;
  const drawW = img.width * cover;
  const drawH = img.height * cover;
  const dx = (pxW - drawW) / 2;
  const dy = (pxH - drawH) / 2 + offsetY * pxH * 0.35;
  ctx.drawImage(img, dx, dy, drawW, drawH);

  if (!makePrintSheet) {
    const blob = await canvasToBlob(single, 0.92);
    return { url: URL.createObjectURL(blob), filename: `${spec.slug}.jpg`, sizeBytes: blob.size };
  }

  // Build printable 4x6" (1200x1800 @ 300 DPI) photo sheet with light cut lines
  const sheet = document.createElement('canvas');
  sheet.width = 1800; // 6 inches landscape
  sheet.height = 1200; // 4 inches
  const sctx = sheet.getContext('2d');
  sctx.fillStyle = '#ffffff';
  sctx.fillRect(0, 0, sheet.width, sheet.height);

  const gap = 36;
  const cols = Math.floor((sheet.width - gap) / (pxW + gap));
  const rows = Math.floor((sheet.height - gap) / (pxH + gap));
  const startX = (sheet.width - (cols * pxW + (cols - 1) * gap)) / 2;
  const startY = (sheet.height - (rows * pxH + (rows - 1) * gap)) / 2;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = startX + c * (pxW + gap);
      const y = startY + r * (pxH + gap);
      sctx.drawImage(single, x, y);
      sctx.strokeStyle = '#cbd5e1';
      sctx.lineWidth = 2;
      sctx.strokeRect(x, y, pxW, pxH);
    }
  }

  const blob = await canvasToBlob(sheet, 0.94);
  return { url: URL.createObjectURL(blob), filename: `${spec.slug}-4x6-sheet.jpg`, sizeBytes: blob.size, count: cols * rows };
}
