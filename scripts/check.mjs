import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { Script } from 'node:vm';
import { fileURLToPath } from 'node:url';

const dist = new URL('../dist/', import.meta.url);
const html = await readFile(new URL('index.html', dist), 'utf8');
const css = await readFile(new URL('styles.css', dist), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, 'HTML contains duplicate IDs');
for (const [, id] of html.matchAll(/\bhref="#([^"]+)"/g)) {
  assert(ids.includes(id), `Missing anchor target: ${id}`);
}
const assets = new Set([
  ...[...html.matchAll(/\b(?:src|href)="(assets\/[^"#]+)"/g)].map(match => match[1]),
  ...[...html.matchAll(/\bsrcset="([^"]+)"/g)].flatMap(match => match[1].split(',').map(source => source.trim().split(/\s+/)[0])),
  ...[...css.matchAll(/url\(["']?(assets\/[^)"']+)["']?\)/g)].map(match => match[1]),
]);
for (const asset of assets) await access(new URL(asset, dist));
const photos = [...html.matchAll(/<img\b[^>]*\bsrc="(assets\/[^" ]+\.webp)"/g)].map(match => match[1].replace('-small.webp', '.webp'));
assert.equal(photos.length, new Set(photos).size, 'Homepage repeats a photograph');
assert(html.includes('Designed &amp; Developed by Matrix Internet'), 'Footer credit missing');
assert(html.includes('href="https://www.matrixinternet.ie/"'), 'Matrix Internet link missing');
assert(!/Back to top/i.test(html), 'Old footer link remains');
assert(!html.includes('mcp.figma.com'), 'Figma capture script must not be in the homepage');
const appUrl = new URL('app.js', dist);
new Script(await readFile(appUrl, 'utf8'), { filename: fileURLToPath(appUrl) });
const alternativeUrl = new URL('index2.html', dist);
const alternative = await readFile(alternativeUrl, 'utf8');
const alternativeIds = [...alternative.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(alternativeIds.length, new Set(alternativeIds).size, 'Alternative contains duplicate IDs');
for (const [, id] of alternative.matchAll(/\bhref="#([^"]+)"/g)) {
  assert(alternativeIds.includes(id), `Missing alternative anchor: ${id}`);
}
assert(alternative.includes('src="app2.js"'), 'Alternative must use its preserved script');
for (const [, asset] of alternative.matchAll(/\b(?:src|href)="((?:assets\/|app2\.js)[^"#]*)"/g)) {
  await access(new URL(asset, dist));
}
const alternativeApp = new URL('app2.js', dist);
new Script(await readFile(alternativeApp, 'utf8'), { filename: fileURLToPath(alternativeApp) });
console.log(`Passed: HTML anchors and IDs, ${assets.size} asset references, ${photos.length} unique photos, footer credit and JavaScript syntax.`);
await import('./check-copy.mjs');
