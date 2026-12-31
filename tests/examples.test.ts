import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../', import.meta.url));
const cli = join(repo, 'src', 'cli.ts');

for (const [name, language, entry] of [
  ['typescript-cli', 'TypeScript', 'src/main.ts'],
  ['go-cli', 'Go', 'main.go'],
] as const) {
  test(`bundled ${language} example verifies with the actual CLI`, async () => {
    const root = join(repo, 'examples', name);
    const result = spawnSync(process.execPath, [cli, '--root', root, 'verify', '--json'], {
      encoding: 'utf8', timeout: 10000,
    });
    assert.equal(result.status, 0, result.stderr || result.stdout);
    assert.equal(JSON.parse(result.stdout).ok, true);
    const architecture = JSON.parse(await readFile(join(root, '.keel', 'architecture.yaml'), 'utf8'));
    assert.deepEqual(architecture.project.languages, [language]);
    assert.ok(architecture.modules.some((module: {path: string, entry_point: boolean}) =>
      module.path === entry && module.entry_point));
    const run = JSON.parse(await readFile(join(root, '.keel', 'run.yaml'), 'utf8'));
    assert.ok(run.commands.test);
    assert.equal(run.execution, 'review-only');
    const readme = await readFile(join(repo, 'README.md'), 'utf8');
    assert.ok(readme.includes(`(examples/${name}/.keel)`));
  });
}
