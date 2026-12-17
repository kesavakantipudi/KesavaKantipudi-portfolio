import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { projects } from '../src/portfolio.js';

const html = readFileSync('dist/index.html', 'utf8');
const origin = 'https://kesavakantipudi.vercel.app';

test('intro uses an inline muted video with a poster and a separate YouTube link', () => {
  assert.ok(html.includes('href="https://youtu.be/JEAEEe984xU"'));
  assert.ok(html.includes('aria-label="Unmute introduction"'));
  const video = html.match(/<video\b[^>]*>/)?.[0];
  assert.match(video, /\bmuted\b/i);
  assert.match(video, /\bplaysinline\b/i);
  assert.match(video, /poster="\/portraits\/intro.webp"/);
  assert.ok(statSync('dist/intro.mp4').size > 0);
  assert.doesNotMatch(html, /<iframe|youtube\.com\/iframe_api/);
});

test('ships navigable, indexable content before hydration', () => {
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  for (const id of ['home', 'about', 'skills', 'projects', 'contact']) {
    assert.ok(html.includes(`id="${id}"`));
    assert.ok(html.includes(`href="#${id}"`));
  }
  for (const project of projects) assert.ok(html.includes(`href="${project.repo}"`));
  assert.equal(html.match(/download="Kesava-Kantipudi-Resume.pdf"/g)?.length, 2);
});

test('features Geo-Agent with a visible in-development label and repository link', () => {
  const cards = [...html.matchAll(/<article class="project">[\s\S]*?<\/article>/g)];
  const first = cards[0]?.[0] ?? '';
  assert.match(first, />Geo-Agent: Satellite Intelligence Agent<\/h3>/);
  assert.match(first, /class="project-status">In development<\/span>/);
  assert.match(first, /href="https:\/\/github\.com\/kesavakantipudi\/Geo-Agent"/);
  assert.equal(cards.filter(([card]) => card.includes('class="project-status"')).length, 1);
});

test('structured data, canonical URL, sitemap and preview agree', () => {
  const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]));
  const person = schema.find(s => s['@type'] === 'Person');
  const website = schema.find(s => s['@type'] === 'WebSite');
  assert.equal(website.url, origin + '/');
  assert.equal(website.author['@id'], person['@id']);
  assert.equal(person.url, website.url);
  assert.ok(html.includes(`rel="canonical" href="${website.url}"`));
  assert.ok(html.includes(`content="${person.image}"`));
  assert.ok(statSync('dist' + new URL(person.image).pathname).size > 0);
  assert.ok(readFileSync('dist/sitemap.xml', 'utf8').includes(`<loc>${website.url}</loc>`));
  assert.ok(readFileSync('dist/robots.txt', 'utf8').includes(origin + '/sitemap.xml'));
});

test('all local links, responsive photos, scripts and manifest icons exist', () => {
  const manifest = JSON.parse(readFileSync('dist/site.webmanifest', 'utf8'));
  const paths = [...html.matchAll(/(?:src|href)="(\/[^"#]+)|(?:^|[ ,"])(\/portraits\/[^ ]+\.webp) \d+w/g)]
    .map(match => match[1] || match[2]);
  for (const path of [...paths, ...manifest.icons.map(icon => icon.src)]) {
    assert.ok(statSync('dist' + path).size > 0, path);
  }
  assert.ok(!html.includes('DISCORD_WEBHOOK_URL'));
});
