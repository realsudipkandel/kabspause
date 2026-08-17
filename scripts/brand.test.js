'use strict';

const assert = require('assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

const manifest = JSON.parse(read('manifest.json'));
assert.strictEqual(manifest.name, 'KabsPause');
assert.strictEqual(manifest.version, '1.0.0');
assert.ok(manifest.description.length <= 132);
assert.ok(manifest.description.includes('virtual companion'));
assert.ok(!/real dog|real cat/i.test(manifest.description));
assert.strictEqual(manifest.action.default_title, 'KabsPause');
assert.strictEqual(manifest.homepage_url, 'https://github.com/realsudipkandel/kabspause');

const theme = read('theme.css');
assert.ok(theme.includes('--kp-plum'));
assert.ok(theme.includes('--kp-tangerine'));
assert.ok(!theme.includes('--pp-mint'));
assert.ok(!theme.includes('--bb-ink'));
assert.ok(!theme.includes('#14b8a6'));
assert.ok(!theme.includes('#FFF6E8'));

const popup = read('popup.html');
assert.ok(popup.includes('KabsPause'));
assert.ok(!popup.includes('Paw Pause'));
assert.ok(popup.includes('brand-mark'));
assert.ok(popup.includes('look-grid'));

const onboarding = read('onboarding.html');
assert.ok(onboarding.includes('KabsPause'));
assert.ok(onboarding.includes('A dusk companion'));
assert.ok(onboarding.includes('does not read page content'));
assert.ok(onboarding.includes('On this device'));

const content = read('content.js');
assert.ok(content.includes("const HOST_ID = 'kabspause-companion-root'"));
assert.ok(content.includes('data-testid="kabspause-companion"'));
assert.ok(content.includes('__kabsPauseCompanionInstance'));
assert.ok(content.includes('#3b1d4a'));
assert.ok(content.includes('#fb7c3a'));

const shared = read('shared.js');
assert.ok(shared.includes("const BRAND_NAME = 'KabsPause'"));
assert.ok(shared.includes("const STORAGE_KEY = 'kabspause.state'"));
assert.ok(shared.includes("const CONTENT_SCRIPT_ID = 'kabspause.companion'"));
assert.ok(shared.includes('function pickStoredStateRecord'));
assert.ok(shared.includes('sound: false'));

const shippedFiles = [
  'manifest.json',
  'shared.js',
  'content.js',
  'service-worker.js',
  'popup.html',
  'popup.js',
  'onboarding.html',
  'onboarding.js',
  'theme.css',
  'excitement.js',
  'sounds.js',
  'meow-samples.js',
];
const forbiddenBrand = /pawpause|paw-pause|Paw Pause|barkbreak|Bark Break|__pawPause|__barkBreak/i;
shippedFiles.forEach(function assertNoFormerBrand(relativePath) {
  const source = read(relativePath);
  assert.ok(
    !forbiddenBrand.test(source),
    `${relativePath} still mentions a former companion product`,
  );
});

const iconSource = read('scripts/generate-icons.js');
assert.ok(iconSource.includes('drawCatHead'));
assert.ok(iconSource.includes('AUBERGINE'));
assert.ok(iconSource.includes('TANGERINE'));
assert.ok(!iconSource.includes('FOREST'));

console.log('kabspause brand.test.js: all assertions passed');
