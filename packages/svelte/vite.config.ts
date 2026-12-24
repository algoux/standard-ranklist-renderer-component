import { svelte } from '@sveltejs/vite-plugin-svelte';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, transformWithEsbuild } from 'vite';
import dts from 'vite-plugin-dts';
// @ts-ignore
import pkg from '../../package.json';

export default defineConfig({
  plugins: [
    svelte({ emitCss: false }),
    {
      // Svelte-aware bundlers compile these files against the application's compiler.
      // In particular Svelte 5 cannot load a Svelte 3 build that imports svelte/internal.
      name: 'svelte-component-entry',
      apply: 'build',
      async buildStart() {
        const src = resolve(__dirname, 'src');
        const entry = resolve(src, 'index.ts');
        const { code } = await transformWithEsbuild(readFileSync(entry, 'utf8'), entry);
        this.emitFile({ type: 'asset', fileName: 'svelte.js', source: code });
        for (const fileName of readdirSync(src).filter((name) => name.endsWith('.svelte'))) {
          this.emitFile({ type: 'asset', fileName, source: readFileSync(resolve(src, fileName)) });
        }
      },
    },
    dts({
      include: ['src/**/*.ts'],
      insertTypesEntry: true,
    }),
  ],
  define: {
    SRK_SUPPORTED_VERSIONS: JSON.stringify(pkg.srkSupportedVersions),
  },
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
    },
    outDir: 'dist',
    rollupOptions: {
      external: [
        '@algoux/standard-ranklist',
        '@algoux/standard-ranklist-utils',
        '@algoux/standard-ranklist-renderer-component-core',
        '@algoux/standard-ranklist-renderer-component-styles',
        'classnames',
        'color',
        'semver',
        // Compiled components and lifecycle functions must share one Svelte runtime.
        'svelte',
        'svelte/internal',
      ],
    },
  },
});
