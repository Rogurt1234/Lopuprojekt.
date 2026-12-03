import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import ts from 'typescript';
async function files(dir: string): Promise<string[]> {
  const result: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const name = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...(await files(name)));
    else if (entry.name.endsWith('.ts')) result.push(name);
  }
  return result;
}
const codes: Record<string, number> = {
  VALIDATION_ERROR: 400,
  INVALID_JSON: 400,
  NOT_FOUND: 404,
  CONFLICT: 409,
  BODY_TOO_LARGE: 413,
  RATE_LIMITED: 429,
  INTERNAL_ERROR: 500,
  DRAINING: 503,
  SERVICE_STARTING: 503,
  DATABASE_UNAVAILABLE: 503,
  NOT_CONFIGURED: 503,
  DISK_LOW: 503,
  BASEMAP_UNAVAILABLE: 503,
  RANGE_NOT_SATISFIABLE: 416,
};
function literals(node: ts.Node): string[] {
  if (ts.isStringLiteral(node) && /^[A-Z][A-Z_0-9]{2,70}$/.test(node.text)) return [node.text];
  if (ts.isConditionalExpression(node))
    return [...literals(node.whenTrue), ...literals(node.whenFalse)];
  return [];
}
for (const file of await files('src')) {
  const source = ts.createSourceFile(
    file,
    await readFile(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  );
  const visit = (node: ts.Node) => {
    if (
      ts.isNewExpression(node) &&
      node.expression.getText(source) === 'AppError' &&
      node.arguments?.[1]
    ) {
      const status =
        node.arguments[0] && ts.isNumericLiteral(node.arguments[0])
          ? Number(node.arguments[0].text)
          : 500;
      for (const code of literals(node.arguments[1]))
        if (status !== 500 || codes[code] === undefined) codes[code] = status;
    }
    if (ts.isPropertyAssignment(node) && node.name.getText(source) === 'code')
      for (const code of literals(node.initializer)) if (!(code in codes)) codes[code] = 500;
    ts.forEachChild(node, visit);
  };
  visit(source);
}
const value =
    JSON.stringify(
      Object.fromEntries(Object.entries(codes).sort(([a], [b]) => a.localeCompare(b))),
      null,
      2,
    ) + '\n',
  file = 'src/lib/error-codes.json';
if (process.argv.includes('--write')) {
  await writeFile(file, value);
  console.log(`Recorded ${Object.keys(codes).length} backend error codes.`);
} else if ((await readFile(file, 'utf8')) !== value)
  throw new Error(
    'Backend error-code catalog differs; run node --import tsx scripts/check-localization.ts --write and review.',
  );
else console.log(`Localized catalog covers ${Object.keys(codes).length} backend error codes.`);
