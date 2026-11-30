import { readFile, writeFile, chown, chmod, lstat } from "node:fs/promises";
import { randomInt } from "node:crypto";
import { execFileSync } from "node:child_process";
const dir = "/var/lib/hommik",
  file = dir + "/setup-secret";
if (
  !(await lstat(file).then(
    () => true,
    () => false,
  ))
) {
  const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  let secret = "";
  for (let i = 0; i < 20; i++) secret += alphabet[randomInt(alphabet.length)];
  const serial = (await readFile("/proc/device-tree/serial-number", "utf8"))
      .replace(/\0/g, "")
      .trim(),
    uid = Number(execFileSync("id", ["-u", "hommik"], { encoding: "utf8" })),
    gid = Number(execFileSync("id", ["-g", "hommik"], { encoding: "utf8" }));
  await writeFile(file, secret + "\n", { mode: 0o640, flag: "wx" });
  await chown(file, 0, gid);
  await chmod(file, 0o640);
  await writeFile(
    dir + "/setup-label.txt",
    `Hommik-${serial.slice(-4).toUpperCase()}\nWi-Fi / setup code: ${secret}\nhttp://192.168.88.1:8080\n`,
    { mode: 0o640, flag: "wx" },
  );
  await chown(dir + "/setup-label.txt", 0, gid);
  if (!Number.isInteger(uid)) throw new Error("Missing kiosk user");
}
