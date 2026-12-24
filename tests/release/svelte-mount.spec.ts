// @vitest-environment jsdom
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, it } from 'vitest';
import { makeSrk040Preview } from '../../dev/srk-040';

it('mounts the built Svelte package with its application runtime', async () => {
  const entry = (name: string) => pathToFileURL(join(process.cwd(), 'packages', name, 'dist/index.js')).href;
  const { Ranklist } = await import(entry('svelte'));
  const { convertToStaticRanklist } = await import(entry('core'));
  const target = document.createElement('div');
  const data = convertToStaticRanklist(makeSrk040Preview());
  const component = new Ranklist({ target, props: { data } });
  try {
    const ranks = Array.from(target.querySelectorAll('tbody tr td:first-child'), (cell) => cell.textContent?.trim());
    expect(ranks).toEqual(['1', '1', '3']);
  } finally {
    component.$destroy();
  }
});
