import { cp, mkdir, rm } from 'node:fs/promises';

const output = new URL('../dist/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output);
for (const entry of ['index.html', 'style.css', 'assets', 'js']) {
  await cp(new URL('../' + entry, import.meta.url), new URL(entry, output), { recursive: true });
}
console.log('Static site ready in dist/');
