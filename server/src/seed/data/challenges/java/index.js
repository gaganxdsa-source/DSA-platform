import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Java versions of the reference solutions: full programs that read stdin and write stdout.
 * They live in the *.java.txt files next to this one, as "### problem-slug" followed by the program.
 */
function load() {
  const folder = dirname(fileURLToPath(import.meta.url));
  const solutions = {};
  for (const file of readdirSync(folder).filter((name) => name.endsWith('.java.txt')).sort()) {
    const parts = readFileSync(join(folder, file), 'utf8').split(/^### (\S+)\n/m);
    for (let i = 1; i < parts.length; i += 2) solutions[parts[i]] = `${parts[i + 1].trim()}\n`;
  }
  return solutions;
}

export const javaSolutions = load();
