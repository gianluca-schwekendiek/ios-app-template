// Formatiert jede geänderte Datei und meldet Lint-Fehler sofort zurück.
import { spawnSync } from 'node:child_process';
import { text } from 'node:stream/consumers';
import { join, relative } from 'node:path';

const root = join(import.meta.dirname, '../..');
const { tool_input: input } = JSON.parse(await text(process.stdin));
const file = relative(root, input.file_path);

// Außerhalb des Projekts (auch auf einem anderen Laufwerk) nichts anfassen.
if (file.startsWith('..') || /^[a-z]:/i.test(file)) process.exit(0);

const run = (bin, ...args) =>
  spawnSync(process.execPath, [join(root, 'node_modules', bin), ...args, file], {
    cwd: root,
    encoding: 'utf8',
  });

const prettier = run('prettier/bin/prettier.cjs', '--write', '--ignore-unknown');
let problems = prettier.status ? prettier.stderr : '';

if (/\.[cm]?[jt]sx?$/.test(file)) {
  const eslint = run('eslint/bin/eslint.js', '--fix', '--max-warnings=0', '--no-warn-ignored');
  if (eslint.status) problems += eslint.stdout + eslint.stderr;
}

if (problems) {
  console.error(problems);
  process.exit(2);
}
