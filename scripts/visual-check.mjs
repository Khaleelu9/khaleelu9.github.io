#!/usr/bin/env node
/**
 * Optional visual smoke test. Requires `playwright-core` (installed with --no-save)
 * and a local Chrome/Edge installation.
 *
 *   npm run preview -- --port 4321
 *   node scripts/visual-check.mjs
 *
 * Verifies, at desktop / tablet / mobile widths:
 *  - no console errors or page exceptions
 *  - no failed requests
 *  - no horizontal overflow
 *  - self-hosted fonts actually load
 *  - the mobile menu opens, closes with Escape and restores state
 *  - heading order is sane
 * Writes full-page screenshots to .screenshots/
 */

import { existsSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const EXECUTABLES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];

const pages = [
  '/',
  '/about',
  '/experience',
  '/skills',
  '/projects',
  '/interests',
  '/contact',
  '/cv',
  '/privacy',
  '/terms',
];

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 834, height: 1112 },
  { name: 'mobile', width: 390, height: 844 },
];

const failures = [];
const warnings = [];

const executable = EXECUTABLES.find((candidate) => existsSync(candidate));

if (!executable) {
  console.error('No Chrome/Edge executable found. Install one or edit EXECUTABLES.');
  process.exit(1);
}

mkdirSync('.screenshots', { recursive: true });

const browser = await chromium.launch({ executablePath: executable });

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });

  for (const route of pages) {
    const page = await context.newPage();
    const consoleErrors = [];
    const failedRequests = [];

    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('pageerror', (error) => consoleErrors.push(`pageerror: ${error.message}`));
    page.on('requestfailed', (request) => {
      failedRequests.push(`${request.url()} — ${request.failure()?.errorText}`);
    });

    const response = await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
    if (!response || response.status() !== 200) {
      failures.push(`${viewport.name} ${route}: HTTP ${response?.status()}`);
    }

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(120);
    await page.evaluate(() => window.scrollTo(0, 0));

    const metrics = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      const offenders = [...document.querySelectorAll('body *')]
        .filter((element) => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return (
            rect.width > 0 &&
            rect.right > window.innerWidth + 1 &&
            style.position !== 'fixed' &&
            style.overflow !== 'hidden'
          );
        })
        .slice(0, 3)
        .map((element) => `${element.tagName.toLowerCase()}.${element.className}`);

      const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map((heading) =>
        Number(heading.tagName[1])
      );
      const skipped = headings.some((level, index) => index > 0 && level - headings[index - 1] > 1);

      return {
        overflow,
        offenders,
        skipped,
        fontsReady: document.fonts.check('16px "Inter Variable"'),
        title: document.title,
      };
    });

    if (metrics.overflow > 1) {
      failures.push(
        `${viewport.name} ${route}: horizontal overflow ${metrics.overflow}px (${metrics.offenders.join(', ')})`
      );
    }
    if (!metrics.fontsReady) failures.push(`${viewport.name} ${route}: Inter font did not load`);
    if (metrics.skipped) warnings.push(`${viewport.name} ${route}: heading level jumps`);
    if (consoleErrors.length) {
      failures.push(`${viewport.name} ${route}: console errors — ${consoleErrors.join(' | ')}`);
    }
    if (failedRequests.length) {
      failures.push(`${viewport.name} ${route}: failed requests — ${failedRequests.join(' | ')}`);
    }

    if (viewport.name !== 'tablet' || route === '/') {
      const name = route === '/' ? 'home' : route.slice(1).replaceAll('/', '-');
      await page.screenshot({
        path: `.screenshots/${viewport.name}-${name}.png`,
        fullPage: true,
      });
    }

    /* Mobile navigation behaviour */
    if (viewport.name === 'mobile' && route === '/') {
      await page.click('[data-nav-toggle]');
      const open = await page.isVisible('[data-mobile-nav].is-open');
      const expanded = await page.getAttribute('[data-nav-toggle]', 'aria-expanded');
      if (!open || expanded !== 'true') failures.push('mobile menu did not open');

      await page.keyboard.press('Escape');
      const closed = !(await page.isVisible('[data-mobile-nav].is-open'));
      if (!closed) failures.push('mobile menu did not close with Escape');

      const locked = await page.evaluate(() => document.body.style.overflow);
      if (locked === 'hidden') failures.push('body scroll lock was not released');
    }

    await page.close();
  }

  await context.close();
}

await browser.close();

console.log(`\nVisual checks against ${BASE}`);
console.log(`Viewports: ${viewports.map((v) => `${v.name} ${v.width}×${v.height}`).join(', ')}`);

if (warnings.length) {
  console.log(`\nWarnings (${warnings.length})`);
  for (const warning of warnings) console.log(`  ! ${warning}`);
}

if (failures.length) {
  console.log(`\nFAIL — ${failures.length} issue(s)`);
  for (const failure of failures) console.log(`  × ${failure}`);
  process.exit(1);
}

console.log('\nPASS — no overflow, console errors, failed requests or menu issues.\n');
console.log('Screenshots written to .screenshots/\n');
