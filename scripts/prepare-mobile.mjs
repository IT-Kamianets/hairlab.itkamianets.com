import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const output = new URL('www/', root);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
// Package only public website assets, never repository or dependency files.
for (const name of ['index.html', '404.html', 'assets']) {
  await cp(new URL(name, root), new URL(name, output), { recursive: true });
}
console.log(`Prepared mobile assets in ${fileURLToPath(output)}`);
