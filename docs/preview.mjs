import { spawn } from 'node:child_process';
import {
  copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync,
  rmSync, statSync, watch, writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const docsDirectory = fileURLToPath(new URL('.', import.meta.url));
const sourceDirectory = fileURLToPath(new URL('../data/', import.meta.url));
const outputDirectory = join(docsDirectory, 'data');
const manifestPath = join(outputDirectory, 'manifest.json');
const mediaName = /^[a-z0-9]+(?:-[a-z0-9]+)*\.(?:png|mp4)$/;

function readMediaNames(directory, names) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory() && !['data', 'node_modules'].includes(entry.name) && !entry.name.startsWith('.')) {
      readMediaNames(path, names);
    }
    if (!entry.isFile() || !entry.name.endsWith('.mdx')) continue;
    for (const [, name] of readFileSync(path, 'utf8').matchAll(/<DocumentationMedia\s+file="([^"]+)"/g)) {
      if (!mediaName.test(name)) throw new Error(`Invalid media filename in ${path}: ${name}`);
      names.add(name);
    }
  }
}

function syncMedia(changed) {
  const names = new Set();
  readMediaNames(docsDirectory, names);
  const previous = existsSync(manifestPath) ? readFileSync(manifestPath, 'utf8') : '[]';
  const available = [];
  for (const name of names) {
    const source = join(sourceDirectory, name);
    const target = join(outputDirectory, name);
    const input = statSync(source, { throwIfNoEntry: false });
    if (!input?.isFile()) continue;
    if (!changed || changed.has(name) || !existsSync(target)) copyFileSync(source, target);
    available.push(name);
  }
  for (const name of JSON.parse(previous)) {
    if (mediaName.test(name) && !available.includes(name)) rmSync(join(outputDirectory, name), { force: true });
  }
  const manifest = JSON.stringify(available.sort()) + '\n';
  if (!existsSync(manifestPath) || manifest !== previous) writeFileSync(manifestPath, manifest);
}

mkdirSync(sourceDirectory, { recursive: true });
mkdirSync(outputDirectory, { recursive: true });
syncMedia();

if (!process.argv.includes('--sync-only')) {
  let pending;
  const changed = new Set();
  const watcher = watch(sourceDirectory, (event, name) => {
    if (name && !mediaName.test(name)) return;
    changed.add(name);
    clearTimeout(pending);
    pending = setTimeout(() => {
      try { syncMedia(changed.has(null) ? undefined : changed); }
      catch (error) { console.error(error.message); }
      finally { changed.clear(); }
    }, 200);
  });
  const preview = spawn('mint dev --no-open --telemetry=false', {
    cwd: docsDirectory,
    shell: true,
    stdio: 'inherit',
  });
  preview.on('error', (error) => console.error(error.message));
  preview.on('close', (code) => {
    clearTimeout(pending);
    watcher.close();
    process.exitCode = code ?? 1;
  });
}
