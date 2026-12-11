import { QR_DOWNLOAD_SIZE, QR_QUIET_ZONE } from '../config/qr.js';
import { getQrLogo } from './qrLogo.js';

function readColors() {
  const styles = getComputedStyle(document.documentElement);
  return {
    paper: styles.getPropertyValue('--color-cream').trim(),
    ink: styles.getPropertyValue('--color-ink').trim(),
  };
}

async function fetchAsDataUrl(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load ${url}`);
  const blob = await response.blob();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

// The logo is embedded, so the file works on its own. xlink:href is for older print software.
async function createLogoMarkup(codeSize, logoUrl, paper) {
  const { center, ringRadius, imageRadius } = getQrLogo(codeSize);
  const corner = center - imageRadius;
  const side = 2 * imageRadius;

  return [
    `<clipPath id="logo"><circle cx="${center}" cy="${center}" r="${imageRadius}"/></clipPath>`,
    `<circle cx="${center}" cy="${center}" r="${ringRadius}" fill="${paper}"/>`,
    `<image x="${corner}" y="${corner}" width="${side}" height="${side}"`,
    ` preserveAspectRatio="xMidYMid slice" clip-path="url(#logo)"`,
    ` xlink:href="${await fetchAsDataUrl(logoUrl)}"/>`,
  ].join('');
}

// logoUrl: null for a code without the logo.
export async function createQrSvgFile(code, logoUrl) {
  const { paper, ink } = readColors();
  const start = -QR_QUIET_ZONE;
  const side = code.size + 2 * QR_QUIET_ZONE;
  const logo = logoUrl ? await createLogoMarkup(code.size, logoUrl, paper) : '';

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"`,
    ` width="${QR_DOWNLOAD_SIZE}" height="${QR_DOWNLOAD_SIZE}"`,
    ` viewBox="${start} ${start} ${side} ${side}">`,
    `<rect x="${start}" y="${start}" width="${side}" height="${side}" fill="${paper}"/>`,
    `<path d="${code.path}" fill="${ink}" shape-rendering="crispEdges"/>`,
    `${logo}</svg>`,
  ].join('');

  return new Blob([svg], { type: 'image/svg+xml' });
}

async function drawLogo(context, codeSize, logoUrl, paper) {
  const { center, ringRadius, imageRadius } = getQrLogo(codeSize);
  const image = new Image();
  image.src = logoUrl;
  await image.decode();

  context.fillStyle = paper;
  context.beginPath();
  context.arc(center, center, ringRadius, 0, 2 * Math.PI);
  context.fill();

  context.beginPath();
  context.arc(center, center, imageRadius, 0, 2 * Math.PI);
  context.clip();
  context.imageSmoothingQuality = 'high';
  const corner = center - imageRadius;
  context.drawImage(image, corner, corner, 2 * imageRadius, 2 * imageRadius);
}

export async function createQrPngFile(code, logoUrl) {
  const { paper, ink } = readColors();
  const canvas = document.createElement('canvas');
  canvas.width = QR_DOWNLOAD_SIZE;
  canvas.height = QR_DOWNLOAD_SIZE;
  const context = canvas.getContext('2d');

  // Whole-pixel modules keep the edges sharp; the leftover pixels widen the quiet zone.
  const moduleSize = Math.floor(QR_DOWNLOAD_SIZE / (code.size + 2 * QR_QUIET_ZONE));
  const offset = Math.floor((QR_DOWNLOAD_SIZE - moduleSize * code.size) / 2);

  context.fillStyle = paper;
  context.fillRect(0, 0, QR_DOWNLOAD_SIZE, QR_DOWNLOAD_SIZE);
  context.translate(offset, offset);
  context.scale(moduleSize, moduleSize);
  context.fillStyle = ink;
  context.fill(new Path2D(code.path));
  if (logoUrl) await drawLogo(context, code.size, logoUrl, paper);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Could not create the PNG.');
  return blob;
}

export function saveFile(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url)); // after the browser has started the download
}
