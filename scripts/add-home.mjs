// Copies the BRAIN homepage (home/) into the root of the built site and builds its facts.json.
// home/index.html is the homepage; home/apps/ is the "Apps I've built" page.
// The Training the Trainer app is built into dist/training/ (see vite.config.js).
import { cpSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
mkdirSync('dist', { recursive: true });
cpSync('home', 'dist', { recursive: true, filter: (src) => !src.endsWith('facts-extra.json') });
console.log('BRAIN homepage, apps and ideas pages copied to dist/');
execFileSync(process.execPath, ['scripts/build-facts.mjs', 'dist/facts.json'], { stdio: 'inherit' });
