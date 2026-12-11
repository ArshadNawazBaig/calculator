import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {chromium} from '@playwright/test';

const base = new URL(process.env.AUDIT_URL || 'http://127.0.0.1:3000');
const minimum = 2500;
const json = async (path) => JSON.parse(await readFile(new URL('../src/data/' + path, import.meta.url), 'utf8'));
const tools = await json('catalog.json');
const {states} = await json('mortgage-states.json');
const paths = [
  ...tools.filter((t) => t.type !== 'directory').map((t) => '/' + t.slug),
  ...states.map((s) => '/mortgage/' + s.name.toLowerCase().replaceAll(' ', '-')),
];

if (new Set(paths).size !== paths.length) throw Error('Duplicate calculator paths');

// Only read public HTML. Do not run page scripts or count hydration payloads.
// Include answers in user-openable FAQ sections and values in worked tables.
// A price like $312,345.67 counts once. Operators and punctuation do not count.
function inspect(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const article = doc.querySelector('article.document-body');
  if (!article) throw Error('Missing guide');
  const errors = [];
  const headings = doc.querySelectorAll('h1');
  if (headings.length !== 1) errors.push('Expected one main heading');
  if (!doc.querySelector('meta[name=description]')?.content) errors.push('Missing description');
  // The fictional name game has an in-house scoring rule and no external source.
  if (!article.querySelector('#method-names, #sources a[href]')) errors.push('Missing sources');
  for (const link of article.querySelectorAll('a[href^="#"]')) {
    if (!doc.getElementById(link.getAttribute('href').slice(1)))
      errors.push('Broken link ' + link.getAttribute('href'));
  }
  const schema = Array.from(
    doc.querySelectorAll('script[type="application/ld+json"]'),
    (s) => JSON.parse(s.textContent)['@type'],
  );
  for (const type of ['Article', 'WebApplication']) {
    if (schema.filter((t) => t === type).length !== 1) errors.push('Expected one ' + type);
  }
  article
    .querySelectorAll(
      'script,style,aside,form,nav,svg,header,footer,button,template,.sr-only,[hidden],[aria-hidden="true"],.editorial-note,#sources',
    )
    .forEach((t) => t.remove());
  const blocks = Array.from(
    article.querySelectorAll('p,li,h2,h3,h4,summary,caption,th,td,figcaption,dt,dd,pre'),
  ).filter((el) => !el.querySelector('p,li,h2,h3,h4,summary,caption,th,td,figcaption,dt,dd,pre'));
  const tokens = (s) =>
    s
      .trim()
      .split(/\s+/u)
      .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  const count = (items) => items.reduce((sum, el) => sum + tokens(el.textContent), 0);
  const paragraphs = blocks.filter((b) => b.matches('p'));
  const longParagraphs = paragraphs
    .filter((p) => tokens(p.textContent) >= 25)
    .map((p) => p.textContent.trim().replace(/\s+/g, ' '));
  if (new Set(longParagraphs).size !== longParagraphs.length) errors.push('Repeated paragraph within article');
  if (/\b(?:NaN|undefined|Infinity)\b/.test(article.querySelector('[data-calculator-studies]')?.textContent || ''))
    errors.push('Invalid example');
  // Use the actual primary heading for a descriptive check. There is no target keyword density.
  const topic = headings[0]?.textContent.trim() || '';
  const normalize = (value) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const phrase = normalize(topic.replace(/\s+\([^)]+\)$/, ''));
  const topicMentions = phrase ? blocks.filter((b) => normalize(b.textContent).includes(phrase)).length : 0;
  if (!topicMentions) errors.push('The main calculator phrase is missing from the article');
  return {
    title: doc.title,
    topic,
    topicMentions,
    words: count(blocks),
    paragraphWords: count(paragraphs),
    errors,
    longParagraphs,
  };
}

const browser = await chromium.launch();
const reports = [];
let next = 0;
const uses = new Map();
try {
  await Promise.all(
    Array.from({length: 4}, async () => {
      const tab = await browser.newPage();
      while (next < paths.length) {
        const path = paths[next++];
        const response = await fetch(new URL(path, base));
        if (!response.ok || response.redirected) throw Error(`${path} gave ${response.status} at ${response.url}`);
        const report = await tab.evaluate(inspect, await response.text());
        if (report.words < minimum) report.errors.push(`Only ${report.words} words`);
        for (const paragraph of new Set(report.longParagraphs)) uses.set(paragraph, (uses.get(paragraph) || 0) + 1);
        reports.push({path, ...report});
      }
    }),
  );
} finally {
  await browser.close();
}

const pages = reports
  .map(({longParagraphs, ...page}) => ({
    ...page,
    sharedParagraphs: longParagraphs.filter((p) => uses.get(p) > 1).length,
    longParagraphs: longParagraphs.length,
  }))
  .sort((a, b) => a.words - b.words || a.path.localeCompare(b.path));
const failures = pages.filter((p) => p.errors.length);
const summary = {
  pages: pages.length,
  total: pages.reduce((n, p) => n + p.words, 0),
  minimum: pages[0].words,
  shortest: pages[0].path,
  failures: failures.length,
};
await mkdir('docs/validation', {recursive: true});
await writeFile('docs/validation/calculator-guides.json', JSON.stringify({summary, pages}, null, 2) + '\n');
console.log(summary);
for (const p of failures) console.error(p.path, p.errors.join(', '));
if (failures.length) process.exitCode = 1;
