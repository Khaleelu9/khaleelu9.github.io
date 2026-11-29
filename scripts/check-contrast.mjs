#!/usr/bin/env node
/**
 * WCAG contrast audit for the palette and the specific colour pairs used in the UI.
 * Zero dependencies. Fails if a pair drops below its target ratio.
 *
 * Ratios: 4.5 for normal text, 3.0 for large text (>=24px, or >=18.66px bold)
 * and meaningful non-text graphics.
 */

const hexToRgb = (hex) => {
  if (Array.isArray(hex)) return hex;
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  return [0, 2, 4].map((offset) => parseInt(full.slice(offset, offset + 2), 16));
};

const srgb = (channel) => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

const luminance = ([r, g, b]) => 0.2126 * srgb(r) + 0.7152 * srgb(g) + 0.0722 * srgb(b);

const contrast = (foreground, background) => {
  const a = luminance(foreground);
  const b = luminance(background);
  const [light, dark] = a > b ? [a, b] : [b, a];
  return (light + 0.05) / (dark + 0.05);
};

/** Composite an rgba() colour over an opaque background. */
const over = (rgba, background) => {
  const match = rgba.match(/rgba?\(([^)]+)\)/);
  if (!match) return hexToRgb(rgba);
  const parts = match[1].split(',').map((value) => Number.parseFloat(value.trim()));
  const [r, g, b, alpha = 1] = parts;
  const bg = hexToRgb(background);
  return [r, g, b].map((channel, i) => Math.round(channel * alpha + bg[i] * (1 - alpha)));
};

const mid = (a, b) => {
  const first = hexToRgb(a);
  const second = hexToRgb(b);
  return first.map((channel, i) => Math.round((channel + second[i]) / 2));
};

const pairs = [
  // Base text
  ['Body text', '#0a2135', '#f7fbfa', 4.5],
  ['Muted text', '#52697c', '#f7fbfa', 4.5],
  ['Muted text (small)', '#5d7486', '#f7fbfa', 4.5],
  ['Text on white cards', '#0a2135', '#ffffff', 4.5],
  ['Muted on white cards', '#52697c', '#ffffff', 4.5],

  // Links and accents used as text
  ['Link text', '#125f93', '#f7fbfa', 4.5],
  ['Green text', '#187550', '#ffffff', 4.5],
  ['Eyebrow / index', '#125f93', '#f7fbfa', 4.5],
  ['Status chip text', '#175e42', '#ecfaf3', 4.5],
  ['Skill tag — working', '#144f77', '#eff8fe', 4.5],
  ['Skill tag — learning', '#5b4585', '#f4f0fd', 4.5],
  ['Takeaway text', '#175e42', '#ecfaf3', 4.5],
  ['Badge text', '#175e42', '#ecfaf3', 4.5],

  // Buttons (white text on gradient)
  ['Primary button — start', '#ffffff', '#1476b6', 4.5],
  ['Primary button — end', '#ffffff', '#1a7f5e', 4.5],
  ['Primary button — mid', '#ffffff', mid('#1476b6', '#1a7f5e'), 4.5],
  ['Primary button — hover', '#ffffff', '#1476b6', 4.5],
  ['Light button on navy', '#0a2135', '#ffffff', 4.5],

  // Display gradient text (large only)
  ['Display gradient — start', '#1476b6', '#f7fbfa', 3.0],
  ['Display gradient — end', '#1d9263', '#f7fbfa', 3.0],

  // Dark surfaces
  ['Footer heading', 'rgba(255,255,255,0.6)', '#071b2c', 4.5],
  ['CTA paragraph', 'rgba(255,255,255,0.72)', '#071b2c', 4.5],
  ['Footer body text', 'rgba(255,255,255,0.72)', '#071b2c', 4.5],
  ['Footer meta text', 'rgba(255,255,255,0.55)', '#071b2c', 4.5],
  ['Footer bottom text', 'rgba(255,255,255,0.55)', '#071b2c', 4.5],
  ['Footer legal links', 'rgba(255,255,255,0.55)', '#071b2c', 4.5],
];

let failures = 0;

console.log('\nContrast audit (WCAG 2.1 AA)');
console.log('─'.repeat(74));

for (const [label, foreground, background, minimum] of pairs) {
  const fg = foreground.startsWith('rgba') ? over(foreground, background) : hexToRgb(foreground);
  const bg = hexToRgb(background);
  const ratio = contrast(fg, bg);
  const pass = ratio >= minimum;
  if (!pass) failures += 1;
  console.log(
    `${pass ? 'PASS' : 'FAIL'}  ${ratio.toFixed(2).padStart(5)}:1  (min ${minimum.toFixed(1)})  ${label}`
  );
}

console.log('─'.repeat(74));

if (failures > 0) {
  console.log(`FAIL — ${failures} contrast pair(s) below target.\n`);
  process.exit(1);
}

console.log(`PASS — all ${pairs.length} colour pairs meet their target.\n`);
