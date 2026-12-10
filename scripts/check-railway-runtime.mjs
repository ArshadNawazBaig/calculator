import {readFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';

// Run against the local release build. Never send this workload to the public site.
const origin = 'http://127.0.0.1:3417';
const health = () => fetch(origin + '/api/health', {signal: AbortSignal.timeout(5000)});
let ready = false;
for (let attempt = 0; attempt < 40; attempt++) {
  const response = await health().catch(() => null);
  if (response?.ok && (await response.json()).status === 'ok') {
    ready = true;
    break;
  }
  await delay(500);
}
if (!ready) throw new Error('The local Railway runtime did not become healthy.');

const {routes} = JSON.parse(await readFile('.next/prerender-manifest.json', 'utf8'));
const translatedPaths = JSON.parse(await readFile('src/data/locales/translated-pages.json', 'utf8'));
const staticPaths = Object.keys(routes).filter(path => path.includes('calculator') || path.endsWith('/about'));
const locales = staticPaths.filter(path => path.endsWith('/about')).map(path => path.slice(0, -'/about'.length));
const clockPaths = translatedPaths.filter(path => path.startsWith('/time/'))
  .map((path, index) => locales[index % locales.length] + path);
if (!staticPaths.length || !locales.length || !clockPaths.length) throw new Error('Missing public routes in the release build.');
const paths = [...staticPaths, ...clockPaths, '/admin/sign-in', '/sitemap-es.xml', '/api/time'];
const queue = paths.values();
async function requestPages() {
  for (const path of queue) {
    const response = await fetch(origin + path, {signal: AbortSignal.timeout(30000)});
    if (response.status !== 200) throw new Error(`${path} returned HTTP ${response.status}.`);
    await response.arrayBuffer();
  }
}
await Promise.all(Array.from({length: 5}, requestPages));
if ((await (await health()).json()).status !== 'ok') throw new Error('The runtime became unhealthy under load.');
console.log(`Served ${paths.length + 1} requests, including ${clockPaths.length} time pages.`);
