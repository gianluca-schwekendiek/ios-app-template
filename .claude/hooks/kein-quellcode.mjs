// Hält den Agenten blackbox-tester von src/ fern: Wer den Code kennt, testet den Code
// statt des versprochenen Verhaltens.
import { text } from 'node:stream/consumers';
import { join } from 'node:path';

const root = join(import.meta.dirname, '../..');
const { tool_input: input } = JSON.parse(await text(process.stdin));
const targets = [input.file_path, input.path, input.pattern, input.command];

// Ohne den Projektpfad selbst, der ebenfalls einen Ordner "src" enthalten kann.
if (targets.some((target) => /(?<![\w-])src(?![\w-])/.test(target?.replace(root, '') ?? ''))) {
  console.error('Blackbox-Test: src/ ist tabu. Leite das Verhalten aus der Beschreibung ab.');
  process.exit(2);
}
