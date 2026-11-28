import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  BTC_CONTENT_MANIFEST,
  BTC_SCENE_PRESENTATION_OVERRIDES,
} from '../src/lib/btc-content-manifest.js';

const root = new URL('../', import.meta.url);
const read = path => fs.readFileSync(new URL(path, root), 'utf8');
const readJson = path => JSON.parse(read(path));

for (const name of [
  'web3.ru.html',
  'netocracy.ru.html',
  'economy.ru.html',
  'luminara-demo-web3.html',
  'luminara-demo-netocracy.html',
]) {
  assert.ok(!fs.existsSync(new URL('src/public/maps/' + name, root)), `excluded map present: ${name}`);
}
assert.equal(BTC_CONTENT_MANIFEST.version, 10);
assert.equal(BTC_CONTENT_MANIFEST.sceneOverrides.length, 105);
assert.match(read('LICENSE'), /GNU AFFERO GENERAL PUBLIC LICENSE/);
for (const path of ['CONTENT-LICENSE', 'content/LICENSE']) {
  const license = read(path);
  assert.match(license, /CC-BY-SA-4.0/);
  assert.match(license, /without a funding condition/);
  assert.match(license, /third-party/);
}

const index = readJson('content/index.json');
const fixture = readJson('scripts/fixtures/btc-infrastructure-v10.json');
const snapshot = readJson('PUBLIC-SNAPSHOT.json').educationalExport;
const courseOutline = read('content/bitcoin-infrastructure.md');
const courseKeys = new Set(fixture.pairs.map(pair => pair.ck));
const chapterSorts = new Map(fixture.chapters.map(chapter => [chapter, []]));
const locales = ['en', 'es', 'fr', 'hy', 'kk', 'ru', 'uk', 'uz'];
const sceneFields = [
  'body', 'canonicalUrl', 'ck', 'insight', 'license', 'licenseScope',
  'sort', 'sources', 'tags', 'terms', 'title', 'topic_key',
].sort();

assert.equal(index.grantScenes, 139);
assert.equal(index.scenes.length, index.grantScenes);
assert.equal(index.aiScenesOutsideGrant, 53);
assert.equal(new Set(index.scenes.map(entry => entry.ck)).size, index.scenes.length);
assert.equal(snapshot.sceneCount, index.grantScenes);
assert.equal(snapshot.bitcoinInfrastructureScenes, 65);
assert.equal(snapshot.bitcoinInfrastructureChapters, 13);
assert.deepEqual([...snapshot.bitcoinInfrastructureLocales].sort(), locales);

const blockedKeys = new Set([
  'id', 'source_id', 'source_hash', 'source_ck', 'btc_variant', 'email',
  'telegram_id', 'external_id', 'access_token', 'refresh_token', 'password',
]);

function inspect(value) {
  if (Array.isArray(value)) {
    value.forEach(inspect);
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      assert.ok(!blockedKeys.has(key), 'private field exported: ' + key);
      inspect(child);
    }
  }
}

function checkLocalizedText(value, label) {
  assert.deepEqual(Object.keys(value).sort(), locales, label);
  assert.ok(Object.values(value).every(text => typeof text === 'string' && text.trim()), label);
}

let foundations = 0;
let firstAtlas = 0;
for (const entry of index.scenes) {
  assert.ok(!entry.ck.startsWith('ai'), entry.ck);
  assert.match(entry.file, /^scenes\/[a-z0-9_-]+\.json$/);
  const scene = readJson('content/' + entry.file);
  assert.equal(scene.ck, entry.ck);
  assert.equal(scene.canonicalUrl, entry.url);
  assert.match(entry.url, /^https:\/\/luminarabtc\.academy\/atlas#\//);
  assert.equal(scene.license, 'CC-BY-SA-4.0');
  assert.ok(scene.title && scene.body, entry.ck);
  inspect(scene);

  if (!entry.ck.startsWith(fixture.course + '-')) {
    if (scene.topic_key === 'bitcoin-atlas') firstAtlas++;
    else foundations++;
    continue;
  }

  assert.ok(courseKeys.delete(entry.ck), entry.ck);
  assert.deepEqual(Object.keys(scene).sort(), sceneFields, entry.ck);
  assert.equal(scene.topic_key, entry.ck.split(':')[0]);
  chapterSorts.get(scene.topic_key).push(scene.sort);
  assert.equal(entry.url,
    `https://luminarabtc.academy/atlas#/research?t=${scene.topic_key}&g=ecosystems&s=${scene.sort}`);
  assert.equal(entry.file, `scenes/${entry.ck.replace(':', '--')}.json`);
  assert.ok(courseOutline.includes(`(${entry.file})`), entry.file);
  checkLocalizedText(scene.title, entry.ck + ' title');
  checkLocalizedText(scene.body, entry.ck + ' body');
  const presentation = BTC_SCENE_PRESENTATION_OVERRIDES[entry.ck];
  if (presentation) assert.deepEqual(scene.title, presentation.title, entry.ck);
  assert.ok(Array.isArray(scene.sources) && scene.sources.length > 0, entry.ck);
  for (const source of scene.sources) {
    assert.deepEqual(Object.keys(source).sort(), ['linkType', 'title', 'url']);
    assert.equal(source.linkType, 'direct');
    assert.match(source.url, /^https:\/\//);
    checkLocalizedText(source.title, source.url);
  }
}

assert.equal(foundations, 63);
assert.equal(firstAtlas, 11);
assert.equal(courseKeys.size, 0, 'a declared Bitcoin Infrastructure scene has no export');
for (const [chapter, sorts] of chapterSorts) {
  assert.deepEqual(sorts.sort((a, b) => a - b), [1, 2, 3, 4, 5], chapter);
}
assert.match(read('PRIVACY.md'), /Eugene Nasyrov/);
assert.match(read('PRIVACY.md'), /luminara.edtech@gmail.com/);
console.log('BTC grant package PASS: 139 exports, 65 exact course scenes in 8 locales, v10/105, excluded maps absent, no CMS identities');
