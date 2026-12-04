import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { expect, it } from 'vitest';
import * as operations from '../src/operations.generated.js';
import * as hooks from '../src/hooks.generated.js';
it('covers every published operation exactly once and records the exact source schema', async () => {
  const raw = await readFile(new URL('../../../backend/openapi.json', import.meta.url), 'utf8');
  const document = JSON.parse(raw) as {
    paths: Record<string, Record<string, { operationId: string }>>;
  };
  const manifest = JSON.parse(
    await readFile(new URL('../src/manifest.generated.json', import.meta.url), 'utf8'),
  ) as {
    schemaSha256: string;
    operations: { id: string; hook: string | null; representation: string }[];
  };
  const ids = Object.values(document.paths)
    .flatMap((methods) => Object.values(methods).map((operation) => operation.operationId))
    .sort();
  expect(manifest.operations.map((operation) => operation.id).sort()).toEqual(ids);
  expect(manifest.schemaSha256).toBe(createHash('sha256').update(raw).digest('hex'));
  for (const operation of manifest.operations) {
    expect(typeof (operations as Record<string, unknown>)[operation.id], operation.id).toBe(
      'function',
    );
    if (operation.hook)
      expect(typeof (hooks as Record<string, unknown>)[operation.hook], operation.hook).toBe(
        'function',
      );
    else expect(operation.representation).toBe('stream');
  }
});
