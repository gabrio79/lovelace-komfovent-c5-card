#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const translationsDir = path.join(root, 'translations');
const cardPath = path.join(root, 'komfovent-c5-card.js');

const files = fs.readdirSync(translationsDir).filter((f) => f.endsWith('.json')).sort();
const translations = {};
for (const file of files) {
  const lang = path.basename(file, '.json').toLowerCase();
  translations[lang] = JSON.parse(fs.readFileSync(path.join(translationsDir, file), 'utf8'));
}

if (!translations.en) {
  throw new Error('Missing required fallback translation file: translations/en.json');
}

const requiredKeys = Object.keys(translations.en).sort();
for (const [lang, dict] of Object.entries(translations)) {
  const keys = Object.keys(dict).sort();
  if (JSON.stringify(keys) !== JSON.stringify(requiredKeys)) {
    throw new Error(`Translation key mismatch in translations/${lang}.json`);
  }
}

const startMarker = '/* TRANSLATIONS_START */';
const endMarker = '/* TRANSLATIONS_END */';
const cardSrc = fs.readFileSync(cardPath, 'utf8');
const startIdx = cardSrc.indexOf(startMarker);
const endIdx = cardSrc.indexOf(endMarker);

if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
  throw new Error('Missing TRANSLATIONS_START / TRANSLATIONS_END markers in komfovent-c5-card.js');
}

const block = `${startMarker}\nconst KOMFOVENT_C5_TRANSLATIONS = ${JSON.stringify(translations, null, 2)};\n${endMarker}`;
const updated = cardSrc.slice(0, startIdx) + block + cardSrc.slice(endIdx + endMarker.length);

if (process.argv.includes('--check')) {
  if (updated !== cardSrc) {
    console.error('komfovent-c5-card.js translations are out of sync with translations/*.json. Run: node scripts/sync-translations.mjs');
    process.exit(1);
  }
  console.log(`Translations in sync (${files.join(', ')})`);
} else {
  fs.writeFileSync(cardPath, updated, 'utf8');
  console.log(`Synced translations (${files.join(', ')}) into komfovent-c5-card.js`);
}
