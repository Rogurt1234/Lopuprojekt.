import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { equal } from "./storage.mjs";
import { run } from "./commands.mjs";
export const shouldProvision = ({
  offlineSince,
  now,
  touchResponsive,
  lastUiHeartbeat,
  online,
}) =>
  !online &&
  offlineSince !== null &&
  now - offlineSince >= 120000 &&
  (!touchResponsive || now - lastUiHeartbeat > 90000);
export class Provisioning {
  constructor(config, wifi, runner = run) {
    this.config = config;
    this.wifi = wifi;
    this.run = runner;
    this.server = null;
    this.nextTry = 0;
    this.attempts = new Map();
  }
  async start() {
    if (this.server || Date.now() < this.nextTry) return;
    this.nextTry = Date.now() + 300000;
    try {
      await this.run(
        "sudo",
        ["-n", "/usr/local/libexec/hommik-hotspot", "start"],
        { timeoutMs: 20000 },
      );
      const secret = (
        await readFile(this.config.setupSecretFile, "utf8")
      ).trim();
      const origin = `http://${this.config.hotspotAddress}:8080`;
      const server = createServer(async (req, res) => {
        res.setHeader("Cache-Control", "no-store");
        res.setHeader(
          "Content-Security-Policy",
          "default-src 'none'; form-action 'self'; frame-ancestors 'none'",
        );
        if (req.method === "GET" && req.url === "/captive-portal") {
          res.setHeader("Content-Type", "application/captive+json");
          res.end(
            JSON.stringify({ captive: true, "user-portal-url": origin + "/" }),
          );
          return;
        }
        if (req.method === "GET") {
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(
            `<!doctype html><html lang="et"><meta name="viewport" content="width=device-width"><title>Hommik · Wi-Fi</title><h1>Hommik · Wi-Fi seadistus</h1><form method="post" action="${origin}/connect"><label>Seadme seadistuskood <input name="secret" type="password" required autocomplete="off"></label><p><label>Võrgu nimi <input name="ssid" maxlength="32" required></label></p><p><label>Wi-Fi parool <input name="password" type="password" maxlength="64" autocomplete="new-password"></label></p><button>Ühenda</button></form></html>`,
          );
          return;
        }
        if (
          req.method !== "POST" ||
          req.url !== "/connect" ||
          (req.headers.origin && req.headers.origin !== origin)
        ) {
          res.writeHead(403);
          res.end("Forbidden");
          return;
        }
        const ip = req.socket.remoteAddress,
          old = this.attempts.get(ip) ?? { count: 0, since: Date.now() };
        if (Date.now() - old.since > 60000) {
          old.count = 0;
          old.since = Date.now();
        }
        old.count++;
        if (this.attempts.size > 128) this.attempts.clear();
        this.attempts.set(ip, old);
        if (old.count > 10) {
          res.writeHead(429);
          res.end("Retry later");
          return;
        }
        try {
          let body = "";
          for await (const c of req) {
            body += c;
            if (body.length > 4096) throw new Error("Too large");
          }
          const input = new URLSearchParams(body);
          if (!equal(input.get("secret"), secret)) {
            res.writeHead(401);
            res.end("Invalid setup code");
            return;
          }
          await this.wifi.connect(
            input.get("ssid"),
            input.get("password") ?? "",
          );
          res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Ühendatud. Võid selle lehe sulgeda.");
          setTimeout(() => void this.stop(), 1000);
        } catch {
          res.writeHead(400);
          res.end("Wi-Fi setup failed");
        }
      });
      await new Promise((resolve, reject) => {
        server.once("error", reject);
        server.listen(8080, this.config.hotspotAddress, resolve);
      });
      this.server = server;
    } catch {
      await this.run("sudo", [
        "-n",
        "/usr/local/libexec/hommik-hotspot",
        "stop",
      ]).catch(() => {});
    }
  }
  async stop() {
    this.server?.close();
    this.server = null;
    await this.run("sudo", [
      "-n",
      "/usr/local/libexec/hommik-hotspot",
      "stop",
    ]).catch(() => {});
  }
}
