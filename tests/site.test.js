import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { searchTools } from '../js/toolkit.js';
import { families, projects } from '../js/content.js';
test('Internal links resolve and asset references stay relative', async () => {
  const html = await readFile('index.html', 'utf8');
  const css = await readFile('style.css', 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [, id] of html.matchAll(/(?:href="#|aria-controls="|aria-labelledby=")([^"]+)"/g))
    assert.ok(ids.includes(id), id);
  for (const [, path] of [
    ...html.matchAll(/(?:src|href)="([^"#]+)"/g),
    ...css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g),
  ]) {
    if (/^(https:|mailto:)/.test(path)) continue;
    assert.ok(path.startsWith('./'), path);
    await access(path);
  }
  assert.ok(projects.every((p) => p.title && p.field && p.method && p.result && p.tools && p.question));
});
test('Journey opens on Education and keeps the military service dates consistent', async () => {
  const html = await readFile('index.html', 'utf8');
  const journey = html.slice(html.indexOf('id="journey"'), html.indexOf('id="projects"'));
  const tabs = [...journey.matchAll(/aria-pressed="(true|false)" aria-controls="(\w+)"/g)];
  assert.deepEqual(
    tabs.map(([, pressed, id]) => [id, pressed]),
    [
      ['education', 'true'],
      ['experience', 'false'],
      ['recognition', 'false'],
    ],
  );
  for (const [, pressed, id] of tabs) {
    const panel = journey.match(new RegExp('<div [^>]*id="' + id + '"[^>]*>'))[0];
    assert.equal(panel.includes('hidden'), pressed === 'false');
  }
  const dates = journey.match(/Military service · ([^<]+)/)[1];
  const experience = journey.slice(journey.indexOf('id="experience"'));
  assert.ok(experience.includes('<span>' + dates + '</span>'));
  assert.ok(experience.includes('<h3>Military service</h3>'));
});

test('Each globe marker has an education entry and two local globe sizes are available', async () => {
  const html = await readFile('index.html', 'utf8');
  const cities = [...html.matchAll(/data-degree="([^"]+)"/g)];
  assert.equal(cities.length, 3);
  for (const [, id] of cities) assert.ok(html.includes('id="' + id + '"'));
  await Promise.all(['globe', 'globe-small'].map((key) => access('assets/figures/' + key + '.webp')));
});

test('Every tool has its own illustration and its optional project resolves', () => {
  const ids = projects.map((p) => p.art);
  assert.equal(new Set(ids).size, projects.length);
  const artwork = new Set();
  const names = new Set();
  for (const family of families) {
    assert.ok(family.tools.length && family.name && family.icon);
    for (const tool of family.tools) {
      assert.ok(tool.name && tool.note && tool.art);
      assert.ok(!names.has(tool.name), 'Duplicate skill ' + tool.name);
      assert.ok(!artwork.has(tool.art), 'Duplicate illustration ' + tool.art);
      names.add(tool.name);
      artwork.add(tool.art);
      if (tool.project) assert.ok(ids.includes(tool.project), tool.name + ' has an unknown project');
    }
  }
});
test('Toolkit search supports aliases, topics, combined terms and empty results', () => {
  const results = (text) =>
    searchTools(text)
      .flat()
      .map((tool) => tool.name);
  assert.deepEqual(results('  EXCEL  '), ['Microsoft Office']);
  assert.deepEqual(results('soft actor-critic'), ['SAC']);
  assert.deepEqual(results('robot torch'), ['PyTorch']);
  assert.deepEqual(results('model context protocol'), ['MCP']);
  assert.deepEqual(results('Productivity & design'), [
    'LaTeX',
    'Microsoft Office',
    'Google Workspace',
    'Canva',
  ]);
  assert.deepEqual(results('no such tool'), []);
  assert.equal(results('').length, families.flatMap((group) => group.tools).length);
});
