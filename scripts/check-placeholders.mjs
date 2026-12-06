import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { URL } from 'node:url';

const root = new URL('../content/', import.meta.url);
const questions = [];
for (const file of readdirSync(root).filter((name) => name.endsWith('.ts'))) {
  const source = readFileSync(new URL(file, root), 'utf8');
  for (const match of source.matchAll(/\[FILL: ([^\]]+)\]/g)) {
    const line = source.slice(0, match.index).split('\n').length;
    questions.push(`${join('content', file)}:${line} — ${match[1]}`);
  }
}
console.log(
  questions.length
    ? `Needs your input (${questions.length} hidden fields):\n${questions.map((q) => `- ${q}`).join('\n')}`
    : 'No remaining content placeholders.',
);
// Unknown facts are allowed in source. Rendering tests enforce that they stay hidden.
