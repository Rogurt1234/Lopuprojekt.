import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

const archivedRun = (provider) => {
  const contents = gunzipSync(
    readFileSync(new URL(`../verification/finalisation-part3-full-${provider}-frozen.log.gz`, import.meta.url)),
  ).toString('utf8');
  const results = [...contents.matchAll(/^\s*([✓↓]) (tests\/\S+\.test\.ts) > (.*?)(?: (\d+)ms)?$/gmu)]
    .map(([, status, file, name, duration]) => ({ file, name, skipped: status === '↓', ms: Number(duration ?? 0) }));
  const summary = contents.match(/Tests\s+(\d+) passed \| (\d+) skipped/u);
  if (!summary || results.length !== Number(summary[1]) + Number(summary[2])) {
    throw new Error(`Unexpected ${provider} archive format`);
  }
  return { results, wall: Number(contents.match(/Duration\s+(\d+\.\d+)s/u)[1]) };
};

const sqlite = archivedRun('sqlite');
const postgres = archivedRun('postgresql');
const files = [...new Set(postgres.results.map(({ file }) => file))].sort();
const fileTotals = (run, file) => {
  const rows = run.results.filter((result) => result.file === file);
  return `${rows.filter((row) => !row.skipped).length}/${rows.length} · ${rows.reduce((total, row) => total + row.ms, 0)}`;
};
const slowest = [...postgres.results].filter((row) => !row.skipped).sort((a, b) => b.ms - a.ms).slice(0, 20);
const escape = (value) => value.replaceAll('|', '\\|');

console.log(`## Baseline by test file

The before measurement uses the retained verbose runs of commit \`3336bc9\` on
the same Windows workstation. This is the last complete measured revision before
the current changes. There were 207 files and ${postgres.results.length.toLocaleString('en-US')}
registered tests per provider. The respective wall times were ${sqlite.wall} s
(SQLite) and ${postgres.wall} s (PostgreSQL). Both jobs ran serial test files.
Each job deployed migrations once into an isolated database shared by its suite.
Neither job migrated or recreated its database between test cases or files.
Some readiness tests create temporary schema files or exercise a DB lock, while
integration fixtures often reseed tables per file. Pure and mocked tests run
under the same provider configuration without needing a live database query.

Per-file cells show **passed / registered · sum of test-body milliseconds**.
This sum excludes imports, hooks, migration startup and other worker overhead.
The full archived logs provide the underlying individual timings.

| File | SQLite | PostgreSQL | Per-file migrations or DB recreation |
| --- | ---: | ---: | --- |
${files.map((file) => `| ${file} | ${fileTotals(sqlite, file)} | ${fileTotals(postgres, file)} | No |`).join('\n')}

## Twenty slowest PostgreSQL test bodies before the changes

| File | Test | ms |
| --- | --- | ---: |
${slowest.map(({ file, name, ms }) => `| ${file} | ${escape(name)} | ${ms} |`).join('\n')}
`);
