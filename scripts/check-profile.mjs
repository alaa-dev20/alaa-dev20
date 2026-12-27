import { existsSync, readFileSync } from 'node:fs';

const profileRoot = new URL('../', import.meta.url);
const readme = readFileSync(new URL('README.md', profileRoot), 'utf8');
const htmlPaths = [...readme.matchAll(/\b(?:src|srcset|href)="(\.\/[^"]+)"/g)];
const markdownPaths = [...readme.matchAll(/\]\((\.\/[^)]+)\)/g)];
const paths = new Set([...htmlPaths, ...markdownPaths].map(([, path]) => path));
const missing = [...paths].filter((path) => !existsSync(new URL(path, profileRoot)));

if (missing.length) {
  for (const path of missing) console.error(`Missing README asset: ${path}`);
  process.exitCode = 1;
} else {
  console.log(`Verified ${paths.size} local README paths.`);
}
