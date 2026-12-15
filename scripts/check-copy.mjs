import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const copy = JSON.parse(await readFile(new URL('content/wireframe-copy.json', root), 'utf8'));
const baseline = JSON.parse(await readFile(new URL('content/version-baselines.json', root), 'utf8'));
const main = await readFile(new URL('index.html', root), 'utf8');
const alternative = await readFile(new URL('index2.html', root), 'utf8');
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
assert(main.includes('<link rel="stylesheet" href="stats.css">'));
assert(!alternative.includes('href="stats.css"'), 'The stats adjustment must only affect the main version');
assert(!main.includes('class="goals-intro"'), 'The main stats grid still contains an empty column');
// Case-study cards in the main version show their photo as a small avatar (stories layout, 3bc275f),
// so those cards are compared by photograph only; every other image must match exactly.
const storyCards = html => [...html.matchAll(/<article class="story-card(?: [^"]*)?">([\s\S]*?)<\/article>/g)].map(match => match[0]);
const withoutStories = html => storyCards(html).reduce((rest, card) => rest.replace(card, ''), html);
const imageTags = html => [...html.matchAll(/<img\b[^>]*>/g)].map(match => match[0]).filter(tag => !tag.includes('assets/linkedin-in.png'));
const photo = tag => tag.match(/\bsrc="assets\/([^"]+?)(?:-small)?\.webp"/)?.[1];
assert.deepEqual(imageTags(withoutStories(main)), imageTags(withoutStories(alternative)), 'Photographs or image attributes changed');
assert.deepEqual(storyCards(main).map(card => imageTags(card).map(photo)), storyCards(alternative).map(card => imageTags(card).map(photo)), 'Case study photographs changed');
for (const [name, filename] of [['index2', 'index2.html'], ['app2', 'app2.js'], ['styles', 'styles.css']]) {
  const bytes = await readFile(new URL(filename, root));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), baseline[name], `Preserved file changed: ${filename}`);
}
console.log('Passed: wireframe headings and body copy, unchanged photographs/shared CSS, and preserved Index2. Requested refinements may add section labels, navigation controls and footer structure.');
