import { randomUUID } from "node:crypto";
import { mkdir, unlink } from "node:fs/promises";
import path from "node:path";
import { atomicWrite } from "./storage.mjs";
import { run, splitEscaped } from "./commands.mjs";
export class Wifi {
  constructor(config, runner = run) {
    this.config = config;
    this.run = runner;
  }
  async scan() {
    try {
      const text = await this.run(
        "nmcli",
        [
          "--terse",
          "--escape",
          "yes",
          "--fields",
          "SSID,SIGNAL,SECURITY,IN-USE",
          "device",
          "wifi",
          "list",
          "ifname",
          this.config.wifiInterface,
          "--rescan",
          "yes",
        ],
        { timeoutMs: 15000 },
      );
      return {
        networks: text
          .trim()
          .split("\n")
          .filter(Boolean)
          .map((line) => {
            const [ssid, signal, security, inUse] = splitEscaped(line);
            return {
              ssid,
              signal: Number(signal) || 0,
              security,
              inUse: inUse === "*",
            };
          }),
        available: true,
      };
    } catch {
      return { networks: [], available: false };
    }
  }
  async status() {
    try {
      const text = await this.run("nmcli", [
          "--terse",
          "--escape",
          "yes",
          "--fields",
          "GENERAL.STATE,GENERAL.CONNECTION,IP4.ADDRESS",
          "device",
          "show",
          this.config.wifiInterface,
        ]),
        lines = text.trim().split("\n").map(splitEscaped),
        value = (k) => lines.find((a) => a[0] === k)?.[1] ?? null,
        connected = /^100\b/.test(value("GENERAL.STATE") ?? ""),
        scan = await this.run("nmcli", [
          "--terse",
          "--escape",
          "yes",
          "--fields",
          "SSID,SIGNAL,IN-USE",
          "device",
          "wifi",
          "list",
          "ifname",
          this.config.wifiInterface,
          "--rescan",
          "no",
        ]).catch(() => ""),
        active = scan
          .split("\n")
          .map(splitEscaped)
          .find((a) => a[2] === "*");
      return {
        connected,
        ssid: connected ? (active?.[0] ?? value("GENERAL.CONNECTION")) : null,
        ip:
          lines
            .find((a) => a[0]?.startsWith("IP4.ADDRESS"))?.[1]
            ?.split("/")[0] ?? null,
        signal: active ? Number(active[1]) : null,
      };
    } catch {
      return { connected: false, ssid: null, ip: null, signal: null };
    }
  }
  async connect(ssid, password) {
    if (
      typeof ssid !== "string" ||
      !ssid.length ||
      Buffer.byteLength(ssid) > 32 ||
      /[\r\n\0]/.test(ssid) ||
      typeof password !== "string" ||
      password.length > 64 ||
      /[\r\n\0]/.test(password) ||
      (password.length > 0 && password.length < 8)
    )
      throw Object.assign(new Error("Invalid Wi-Fi credentials"), {
        status: 400,
      });
    const uuid = randomUUID(),
      args = [
        "connection",
        "add",
        "type",
        "wifi",
        "ifname",
        this.config.wifiInterface,
        "con-name",
        "Hommik-" + uuid,
        "connection.uuid",
        uuid,
        "ssid",
        ssid,
      ];
    if (password)
      args.push("wifi-sec.key-mgmt", "wpa-psk", "wifi-sec.psk-flags", "0");
    await this.run("nmcli", args);
    const secrets = path.join(this.config.dataDir, "secrets", uuid);
    try {
      const up = [
        "--wait",
        "30",
        "connection",
        "up",
        "uuid",
        uuid,
        "ifname",
        this.config.wifiInterface,
      ];
      if (password) {
        await mkdir(path.dirname(secrets), { recursive: true, mode: 0o700 });
        await atomicWrite(
          secrets,
          "802-11-wireless-security.psk:" + password + "\n",
        );
        up.push("passwd-file", secrets);
      }
      await this.run("nmcli", up, { timeoutMs: 35000 });
      return { connected: true, ssid };
    } catch {
      await this.run("nmcli", ["connection", "delete", "uuid", uuid]).catch(
        () => {},
      );
      throw Object.assign(new Error("Wi-Fi connection failed"), {
        status: 502,
      });
    } finally {
      await unlink(secrets).catch(() => {});
    }
  }
  async forget(id) {
    if (!/^[a-f0-9-]{36}$/.test(id))
      throw Object.assign(new Error("Invalid network UUID"), { status: 400 });
    await this.run("nmcli", ["connection", "delete", "uuid", id]);
  }
  async forgetAll() {
    const text = await this.run("nmcli", [
      "--terse",
      "--escape",
      "yes",
      "--fields",
      "UUID,TYPE",
      "connection",
      "show",
    ]);
    for (const [uuid, type] of text
      .trim()
      .split("\n")
      .filter(Boolean)
      .map(splitEscaped))
      if (type === "802-11-wireless" || type === "wifi")
        await this.forget(uuid);
  }
}
