'use strict';

/**
 * Minimal PNG writer for KabsPause icons (no native deps).
 * Aubergine tile + peach cat head + tangerine pause bars.
 */

const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const ROOT = path.resolve(__dirname, '..');
const ICONS_DIR = path.join(ROOT, 'icons');
const SIZES = [16, 32, 48, 128];

const AUBERGINE = [59, 29, 74, 255];
const AUBERGINE_DEEP = [42, 18, 56, 255];
const PEACH = [255, 179, 138, 255];
const TANGERINE = [251, 124, 58, 255];
const CLEAR = [0, 0, 0, 0];

function crc32(buf) {
  let crc = 0xffffffff;
  for (let index = 0; index < buf.length; index += 1) {
    crc ^= buf[index];
    for (let bit = 0; bit < 8; bit += 1) {
      const mask = -(crc & 1);
      crc = (crc >>> 1) ^ (0xedb88320 & mask);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  const crcVal = crc32(Buffer.concat([typeBuf, data]));
  crcBuf.writeUInt32BE(crcVal, 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0;
    rgba.copy(raw, rowStart + 1, y * stride, y * stride + stride);
  }
  const compressed = zlib.deflateSync(raw);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', compressed),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function setPixel(rgba, size, x, y, color) {
  if (x < 0 || y < 0 || x >= size || y >= size) {
    return;
  }
  const offset = (y * size + x) * 4;
  rgba[offset] = color[0];
  rgba[offset + 1] = color[1];
  rgba[offset + 2] = color[2];
  rgba[offset + 3] = color[3];
}

function fillRect(rgba, size, x0, y0, x1, y1, color) {
  const left = Math.max(0, Math.floor(x0));
  const top = Math.max(0, Math.floor(y0));
  const right = Math.min(size - 1, Math.floor(x1));
  const bottom = Math.min(size - 1, Math.floor(y1));
  for (let y = top; y <= bottom; y += 1) {
    for (let x = left; x <= right; x += 1) {
      setPixel(rgba, size, x, y, color);
    }
  }
}

function fillCircle(rgba, size, cx, cy, radius, color) {
  const r2 = radius * radius;
  for (let y = Math.floor(cy - radius); y <= Math.ceil(cy + radius); y += 1) {
    for (let x = Math.floor(cx - radius); x <= Math.ceil(cx + radius); x += 1) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= r2) {
        setPixel(rgba, size, x, y, color);
      }
    }
  }
}

function fillRoundedRect(rgba, size, x0, y0, x1, y1, radius, color) {
  const left = Math.max(0, Math.floor(x0));
  const top = Math.max(0, Math.floor(y0));
  const right = Math.min(size - 1, Math.floor(x1));
  const bottom = Math.min(size - 1, Math.floor(y1));
  const corner = Math.max(1, Math.floor(radius));
  fillRect(rgba, size, left + corner, top, right - corner, bottom, color);
  fillRect(rgba, size, left, top + corner, right, bottom - corner, color);
  fillCircle(rgba, size, left + corner, top + corner, corner, color);
  fillCircle(rgba, size, right - corner, top + corner, corner, color);
  fillCircle(rgba, size, left + corner, bottom - corner, corner, color);
  fillCircle(rgba, size, right - corner, bottom - corner, corner, color);
}

function fillTriangle(rgba, size, x0, y0, x1, y1, x2, y2, color) {
  const minX = Math.max(0, Math.floor(Math.min(x0, x1, x2)));
  const maxX = Math.min(size - 1, Math.ceil(Math.max(x0, x1, x2)));
  const minY = Math.max(0, Math.floor(Math.min(y0, y1, y2)));
  const maxY = Math.min(size - 1, Math.ceil(Math.max(y0, y1, y2)));
  const area = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
  if (area === 0) {
    return;
  }
  for (let y = minY; y <= maxY; y += 1) {
    for (let x = minX; x <= maxX; x += 1) {
      const w0 = ((x1 - x) * (y2 - y) - (x2 - x) * (y1 - y)) / area;
      const w1 = ((x2 - x) * (y0 - y) - (x0 - x) * (y2 - y)) / area;
      const w2 = 1 - w0 - w1;
      if (w0 >= 0 && w1 >= 0 && w2 >= 0) {
        setPixel(rgba, size, x, y, color);
      }
    }
  }
}

function drawCatHead(rgba, size, cx, cy, scale, color) {
  const faceR = Math.max(3, scale * 0.42);
  fillCircle(rgba, size, cx, cy + scale * 0.08, faceR, color);
  fillTriangle(
    rgba,
    size,
    cx - scale * 0.42,
    cy - scale * 0.02,
    cx - scale * 0.08,
    cy - scale * 0.02,
    cx - scale * 0.34,
    cy - scale * 0.48,
    color,
  );
  fillTriangle(
    rgba,
    size,
    cx + scale * 0.08,
    cy - scale * 0.02,
    cx + scale * 0.42,
    cy - scale * 0.02,
    cx + scale * 0.34,
    cy - scale * 0.48,
    color,
  );
}

function drawPauseBars(rgba, size, x, y, barWidth, barHeight, gap, color) {
  fillRoundedRect(rgba, size, x, y, x + barWidth, y + barHeight, Math.max(1, barWidth / 2), color);
  fillRoundedRect(
    rgba,
    size,
    x + barWidth + gap,
    y,
    x + barWidth * 2 + gap,
    y + barHeight,
    Math.max(1, barWidth / 2),
    color,
  );
}

function drawIcon(size) {
  const rgba = Buffer.alloc(size * size * 4);
  for (let index = 0; index < rgba.length; index += 4) {
    rgba[index] = CLEAR[0];
    rgba[index + 1] = CLEAR[1];
    rgba[index + 2] = CLEAR[2];
    rgba[index + 3] = CLEAR[3];
  }

  const margin = Math.max(1, Math.floor(size / 18));
  const radius = Math.max(3, Math.floor(size * 0.22));
  fillRoundedRect(rgba, size, margin, margin, size - margin, size - margin, radius, AUBERGINE_DEEP);
  fillRoundedRect(
    rgba,
    size,
    margin + 1,
    margin + 1,
    size - margin - 1,
    size - margin - 1,
    Math.max(2, radius - 1),
    AUBERGINE,
  );

  const catCx = size * 0.4;
  const catCy = size * 0.54;
  const scale = size * 0.42;
  drawCatHead(rgba, size, catCx, catCy, scale, PEACH);

  const barWidth = Math.max(2, size * 0.07);
  const barHeight = Math.max(6, size * 0.34);
  const gap = Math.max(2, size * 0.055);
  const barsX = size * 0.66;
  const barsY = (size - barHeight) / 2;
  drawPauseBars(rgba, size, barsX, barsY, barWidth, barHeight, gap, TANGERINE);

  if (size >= 48) {
    fillCircle(rgba, size, catCx - scale * 0.12, catCy + scale * 0.04, Math.max(1, size * 0.02), AUBERGINE_DEEP);
    fillCircle(rgba, size, catCx + scale * 0.12, catCy + scale * 0.04, Math.max(1, size * 0.02), AUBERGINE_DEEP);
  }

  return encodePng(size, size, rgba);
}

function main() {
  fs.mkdirSync(ICONS_DIR, { recursive: true });
  SIZES.forEach(function writeSize(size) {
    const filePath = path.join(ICONS_DIR, `icon-${size}.png`);
    fs.writeFileSync(filePath, drawIcon(size));
    process.stdout.write(`Wrote ${filePath}\n`);
  });
}

main();
