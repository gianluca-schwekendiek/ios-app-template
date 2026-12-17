// Macht aus dem Template eine eigene App:
//   npm run init-app -- "Meine App" de.beispiel.meineapp
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

import { format } from 'prettier';

const { positionals } = parseArgs({ allowPositionals: true });
const [name, bundleId] = positionals;

if (!name || !/^[a-z][a-z0-9-]*(\.[a-z0-9-]+)+$/i.test(bundleId ?? '')) {
  console.error('Aufruf: npm run init-app -- "Meine App" de.beispiel.meineapp');
  process.exit(1);
}

const umlauts = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };
const slug = name
  .toLowerCase()
  .replace(/[äöüß]/g, (letter) => umlauts[letter])
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

if (!/^[a-z]/.test(slug)) {
  console.error('Der Name muss mit einem Buchstaben beginnen.');
  process.exit(1);
}

async function updateJson(file, change) {
  const url = new URL(`../${file}`, import.meta.url);
  const json = JSON.parse(await readFile(url, 'utf8'));
  change(json);
  // Prettier wählt das Format nach Dateiname, package*.json schreibt es wie npm.
  await writeFile(
    url,
    await format(JSON.stringify(json, null, 2), { filepath: file, printWidth: 100 })
  );
}

await updateJson('app.json', ({ expo }) => {
  expo.name = name;
  expo.slug = slug;
  expo.scheme = slug.replaceAll('-', '');
  expo.version = '0.1.0';
  expo.ios.bundleIdentifier = bundleId;
});
await updateJson('package.json', (json) => {
  json.name = slug;
  json.version = '0.1.0';
});
await updateJson('package-lock.json', (json) => {
  json.name = slug;
  json.version = '0.1.0';
  json.packages[''].name = slug;
  json.packages[''].version = '0.1.0';
});

console.log(`${name} (${bundleId}) ist eingerichtet. Als Nächstes: npm run verify`);
