/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

/**
 * Stamps dist/sw.js with a fingerprint of everything in the build. Browsers only notice a new
 * version of the app when sw.js itself changes.
 */
function serviceWorkerVersion(): Plugin {
  let dist = '';
  return {
    name: 'service-worker-version',
    apply: 'build',
    configResolved: (config) => {
      dist = join(config.root, config.build.outDir);
    },
    closeBundle: () => {
      const hash = createHash('sha256');
      const files = readdirSync(dist, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile())
        .map((f) => join(f.parentPath, f.name))
        .sort();
      for (const file of files) hash.update(file.slice(dist.length)).update(readFileSync(file));
      const path = join(dist, 'sw.js');
      const source = readFileSync(path, 'utf8');
      if (!source.includes('__BUILD__')) throw new Error('sw.js has no __BUILD__ to stamp');
      writeFileSync(path, source.replace('__BUILD__', hash.digest('hex').slice(0, 12)));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serviceWorkerVersion()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:4000',
      '/uploads': 'http://localhost:4000',
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
