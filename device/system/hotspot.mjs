#!/usr/bin/node
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readFile, writeFile, unlink } from "node:fs/promises";
const exec = promisify(execFile),
  action = process.argv[2],
  config = JSON.parse(await readFile("/var/lib/hommik/config.json", "utf8")),
  iface = config.hotspotInterface ?? "hommik-ap",
  station = config.wifiInterface ?? "wlan0";
if (
  process.getuid() !== 0 ||
  !["start", "stop"].includes(action) ||
  !/^[-A-Za-z0-9_]{1,15}$/.test(iface) ||
  !/^[-A-Za-z0-9_]{1,15}$/.test(station)
)
  throw new Error("Invalid hotspot capability");
const run = (bin, args) =>
    exec(bin, args, {
      timeout: 15000,
      maxBuffer: 65536,
      env: { ...process.env, LC_ALL: "C" },
    }),
  name = "hommik-provision";
if (action === "stop") {
  await run("nmcli", ["connection", "down", "id", name]).catch(() => {});
  await run("nmcli", ["connection", "delete", "id", name]).catch(() => {});
  await run("iw", ["dev", iface, "del"]).catch(() => {});
  await run("nft", ["delete", "table", "inet", "hommik_provision"]).catch(
    () => {},
  );
  process.exit(0);
}
await run("iw", ["dev", station, "interface", "add", iface, "type", "__ap"]);
const serial = (await readFile("/proc/device-tree/serial-number", "utf8"))
    .replace(/\0/g, "")
    .trim(),
  secret = (await readFile("/var/lib/hommik/setup-secret", "utf8")).trim();
if (!/^[A-Z2-9]{20}$/.test(secret))
  throw new Error("Invalid printed setup secret");
await run("nmcli", [
  "connection",
  "add",
  "type",
  "wifi",
  "ifname",
  iface,
  "con-name",
  name,
  "ssid",
  "Hommik-" + serial.slice(-4).toUpperCase(),
  "802-11-wireless.mode",
  "ap",
  "wifi-sec.key-mgmt",
  "wpa-psk",
  "wifi-sec.psk-flags",
  "0",
  "ipv4.method",
  "shared",
  "ipv4.addresses",
  "192.168.88.1/24",
  "ipv6.method",
  "disabled",
  "connection.autoconnect",
  "no",
]);
const file = "/var/lib/hommik/network-profiles/.hotspot-secret";
try {
  await writeFile(file, "802-11-wireless-security.psk:" + secret + "\n", {
    mode: 0o600,
    flag: "wx",
  });
  await run("nmcli", [
    "--wait",
    "15",
    "connection",
    "up",
    "id",
    name,
    "passwd-file",
    file,
  ]);
} finally {
  await unlink(file).catch(() => {});
}
const rules = `table inet hommik_provision {\n chain input { type filter hook input priority -5; policy accept; iifname "${iface}" udp dport { 53, 67, 68 } accept; iifname "${iface}" tcp dport { 53, 8080 } accept; iifname "${iface}" drop; }\n chain forward { type filter hook forward priority -5; policy accept; iifname "${iface}" drop; }\n chain captive { type nat hook prerouting priority dstnat; iifname "${iface}" tcp dport 80 redirect to :8080; }\n}\n`;
const child = execFile("nft", ["-f", "-"], { timeout: 5000 }, (error) => {
  if (error) process.exitCode = 1;
});
child.stdin.end(rules);
