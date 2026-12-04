#!/usr/bin/env node
// Builds the generated profile assets. No dependencies; run with: node scripts/build-assets.mjs
//
//   1. assets/dark/typing.svg  is generated from the ROLES list below.
//   2. assets/light/*.svg      are derived from assets/dark/*.svg by swapping the palette.
//
// The other files in assets/dark are written by hand and are the source of truth.

import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';

const ROLES = [
  'Full-Stack Software Engineer',
  'Frontend Engineer / React + Next.js',
  'Backend Engineer / Node.js + NestJS',
  'Mobile + IoT Engineer / React Native + BLE',
  '2D Game Developer / PixiJS + GSAP + Spine',
];

// Seconds spent on each phase of one role.
const TYPE = 1.4;
const HOLD = 2.0;
const ERASE = 0.6;
const PAUSE = 0.5;

// GitHub dark palette -> GitHub light palette.
const LIGHT = {
  '#0d1117': '#ffffff',
  '#161b22': '#f6f8fa',
  '#30363d': '#d0d7de',
  '#e6edf3': '#1f2328',
  '#8b949e': '#656d76',
  '#58a6ff': '#0969da',
  '#3fb950': '#1a7f37',
};

const DARK_DIR = new URL('../assets/dark/', import.meta.url);
const LIGHT_DIR = new URL('../assets/light/', import.meta.url);

const escapeXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function typingSvg() {
  const CHAR = 12; // advance width of one character, enforced with textLength
  const X = 28;
  const slot = TYPE + HOLD + ERASE + PAUSE;
  const total = slot * ROLES.length;
  const at = (t) => (t / total).toFixed(5);

  const cursor = { values: [X + 1], times: ['0'] };
  const lines = ROLES.map((role, i) => {
    const n = role.length;
    const start = i * slot;
    const values = [0];
    const times = ['0'];
    const step = (t, chars) => {
      values.push(chars * CHAR);
      times.push(at(t));
      cursor.values.push(X + 1 + chars * CHAR);
      cursor.times.push(at(t));
    };
    for (let k = 1; k <= n; k++) step(start + (k * TYPE) / n, k);
    for (let k = 1; k <= n; k++) step(start + TYPE + HOLD + (k * ERASE) / n, n - k);
    // The first role keeps its full width as the static fallback when SMIL is unavailable.
    const base = i === 0 ? n * CHAR : 0;
    return (
      `<clipPath id="c${i}"><rect x="${X}" width="${base}" height="36">` +
      `<animate attributeName="width" calcMode="discrete" values="${values.join(';')}" keyTimes="${times.join(';')}" dur="${total}s" repeatCount="indefinite"/>` +
      `</rect></clipPath>` +
      `<text x="${X}" y="25" textLength="${n * CHAR}" lengthAdjust="spacing" clip-path="url(#c${i})">${escapeXml(role)}</text>`
    );
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 36" role="img" aria-labelledby="t">
<title id="t">${escapeXml(ROLES.join('. '))}.</title>
<path d="M6 11l8 7-8 7" fill="none" stroke="#8b949e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<g font-family="ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace" font-size="20" fill="#58a6ff">
${lines.join('\n')}
</g>
<rect x="${X + 1 + ROLES[0].length * CHAR}" y="7" width="2" height="23" fill="#58a6ff">
<animate attributeName="x" calcMode="discrete" values="${cursor.values.join(';')}" keyTimes="${cursor.times.join(';')}" dur="${total}s" repeatCount="indefinite"/>
<animate attributeName="opacity" calcMode="discrete" values="1;0" keyTimes="0;.5" dur="1s" repeatCount="indefinite"/>
</rect>
</svg>
`;
}

const toLight = (svg) => svg.replace(/#[0-9a-f]{6}\b/gi, (hex) => LIGHT[hex.toLowerCase()] ?? hex);

await mkdir(LIGHT_DIR, { recursive: true });
await writeFile(new URL('typing.svg', DARK_DIR), typingSvg());

const files = (await readdir(DARK_DIR)).filter((f) => f.endsWith('.svg')).sort();
for (const file of files) {
  const dark = await readFile(new URL(file, DARK_DIR), 'utf8');
  await writeFile(new URL(file, LIGHT_DIR), toLight(dark));
  console.log(`${file.padEnd(14)} ${(Buffer.byteLength(dark) / 1024).toFixed(1)} kB`);
}
