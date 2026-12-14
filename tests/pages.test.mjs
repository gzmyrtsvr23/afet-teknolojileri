import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { spawnSync } from 'node:child_process';
for (const [url, base] of [
  ['https://example.github.io/afet-teknolojileri', '/afet-teknolojileri'],
  ['https://afetteknolojileri.com/', '/'],
]) {
  test('Pages configuration ' + url, () => {
    const result = spawnSync(
      process.execPath,
      [
        '--input-type=module',
        '-e',
        "import config from './astro.config.mjs';console.log(JSON.stringify([config.site,config.base]))",
      ],
      { encoding: 'utf8', env: { ...process.env, PAGES_URL: url } },
    );
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), [new URL(url).origin, base]);
  });
}
test('publish only static site', () => {
  const workflow = readFileSync('.github/workflows/pages.yml', 'utf8');
  assert.match(workflow, /path: dist/);
  assert.match(workflow, /needs: build/);
});
