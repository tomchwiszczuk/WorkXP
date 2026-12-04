import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const copy = JSON.parse(await readFile(new URL('content/wireframe-copy.json', root), 'utf8'));
const baseline = JSON.parse(await readFile(new URL('content/version-baselines.json', root), 'utf8'));
const main = await readFile(new URL('dist/index.html', root), 'utf8');
const alternative = await readFile(new URL('dist/index2.html', root), 'utf8');
const plain = value => value.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
function byId(id) {
  const match = main.match(new RegExp(`<([a-z0-9]+)\\b[^>]*\\bid="${id}"[^>]*>([\\s\\S]*?)<\\/\\1>`, 'i'));
  assert(match, `Missing copy target: ${id}`);
  return plain(match[2]);
}
function articles(className) {
  return [...main.matchAll(new RegExp(`<article class="${className}(?: [^"]*)?">([\\s\\S]*?)<\\/article>`, 'g'))].map(match => match[1]);
}
function contains(text) {
  assert(plain(main).includes(text), `Wireframe copy missing or changed: ${text}`);
}
for (const [id, expected] of [
  ['hero-title', copy.hero.title], ['audiences-title', copy.audiences.title],
  ['process-title', copy.process.title], ['news-title', copy.news.title],
  ['stories-title', copy.stories.title], ['newsletter-title', copy.newsletter.title],
]) assert.equal(byId(id), expected, `Wireframe heading changed: ${id}`);
for (const expected of [copy.hero.description, copy.hero.primary, copy.hero.secondary,
  copy.audiences.description, copy.process.description, copy.process.action,
  copy.news.all, copy.stories.all, copy.newsletter.description,
  copy.newsletter.action, copy.newsletter.consent, copy.footer.funding]) contains(expected);
const stats = [...main.matchAll(/<div class="stat">([\s\S]*?)<\/div>/g)].map(match => match[1]);
assert.equal(stats.length, copy.stats.length);
stats.forEach((value, i) => {
  assert.equal(plain(value.match(/<strong>([\s\S]*?)<\/strong>/)[1]), copy.stats[i].value);
  assert.equal(plain(value.match(/<p>([\s\S]*?)<\/p>/)[1]), copy.stats[i].label);
});
const audiences = articles('audience-card');
assert.equal(audiences.length, copy.audiences.cards.length);
audiences.forEach((value, i) => {
  assert.equal(plain(value.match(/<h3>([\s\S]*?)<\/h3>/)[1]), copy.audiences.cards[i].title);
  assert(plain(value).includes(copy.audiences.cards[i].description));
});
copy.process.steps.forEach(step => { contains(step.title); contains(step.description); });
const news = articles('news-card');
assert.equal(news.length, 3);
news.forEach(value => {
  assert.equal(plain(value.match(/<h3>([\s\S]*?)<\/h3>/)[1]), copy.news.cardTitle);
  assert(plain(value).includes(copy.news.description));
  assert(plain(value).includes(copy.news.action));
});
const stories = articles('story-card');
assert.equal(stories.length, copy.stories.titles.length);
stories.forEach((value, i) => {
  assert.equal(plain(value.match(/<h3>([\s\S]*?)<\/h3>/)[1]), copy.stories.titles[i]);
  assert(plain(value).includes(copy.stories.description));
  assert(plain(value).includes(copy.stories.action));
});
assert(main.includes(`placeholder="${copy.newsletter.placeholder}"`));
for (const old of ['Your skills.', 'Real projects.', 'Lasting impact.', 'Your potential.',
  'Find your opportunity', 'A fresh perspective.', 'Keep me in the loop', 'Programme goals for 2028']) {
  assert(!plain(main).includes(old), `Alternative copy leaked into the main version: ${old}`);
}
const tags = html => [...html.matchAll(/<(\/?)([a-z][\w:-]*)\b[^>]*>/gi)]
  .filter(match => match[2].toLowerCase() !== 'br').map(match => match[1] + match[2].toLowerCase());
const outsideStats = html => html
  .replace(/<section class="goals-band"[^>]*>[\s\S]*?<\/section>/, '')
  .replace('<link rel="stylesheet" href="stats.css">', '');
assert(main.includes('<link rel="stylesheet" href="stats.css">'));
assert(!alternative.includes('href="stats.css"'), 'The stats adjustment must only affect the main version');
assert(!main.includes('class="goals-intro"'), 'The main stats grid still contains an empty column');
assert.deepEqual(tags(outsideStats(main)), tags(outsideStats(alternative)), 'The structure outside the approved stats adjustment changed');
const imageTags = html => [...html.matchAll(/<img\b[^>]*>/g)].map(match => match[0]);
assert.deepEqual(imageTags(main), imageTags(alternative), 'Photographs or image attributes changed');
const classes = html => [...html.matchAll(/\bclass="([^"]*)"/g)].map(match => match[1]);
assert.deepEqual(classes(outsideStats(main)), classes(outsideStats(alternative)), 'Style classes outside the approved stats adjustment changed');
for (const [name, filename] of [['index2', 'dist/index2.html'], ['app2', 'dist/app2.js'], ['styles', 'dist/styles.css']]) {
  const bytes = await readFile(new URL(filename, root));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), baseline[name], `Preserved file changed: ${filename}`);
}
console.log('Passed: exact wireframe copy, isolated stats layout adjustment, unchanged remaining structure/classes/images/shared CSS, and preserved Index2.');
