import { spawnSync } from "node:child_process";
import { access } from "node:fs/promises";
import path from "node:path";
import { ensurePythonPip } from "./python-environment.mjs";
const root = path.resolve(import.meta.dirname, "..");
const npm = process.env.npm_execpath;
if (!npm) throw new Error("Run npm run setup from the repository root");
function run(command, args, directory = root) {
  const result = spawnSync(command, args, {
    cwd: directory,
    stdio: "inherit",
    windowsHide: true,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
for (const directory of [
  root,
  path.join(root, "backend"),
  path.join(root, "frontend"),
])
  run(process.execPath, [npm, "install", "--no-fund", "--no-audit"], directory);
run(process.execPath, ["scripts/setup-real.mjs"], path.join(root, "backend"));
const forecast = path.join(root, "forecast");
const python = path.join(
  forecast,
  ".venv",
  process.platform === "win32" ? "Scripts/python.exe" : "bin/python",
);
if (
  !(await access(python).then(
    () => true,
    () => false,
  ))
) {
  const launcher = process.platform === "win32" ? "py" : "python3";
  run(
    launcher,
    [...(process.platform === "win32" ? ["-3.12"] : []), "-m", "venv", ".venv"],
    forecast,
  );
}
ensurePythonPip(python);
run(
  python,
  ["-m", "pip", "install", "--require-hashes", "-r", "requirements.txt"],
  forecast,
);
console.log(
  "Ready. Run npm run dev:all. Optional credentials are listed by npm --prefix backend run doctor.",
);
