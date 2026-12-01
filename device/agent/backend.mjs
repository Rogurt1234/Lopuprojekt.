import { EventEmitter } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { OfflineCache } from "./cache.mjs";
import path from "node:path";
import { responseJson } from "./http.mjs";
export class Backend extends EventEmitter {
  constructor(config, state, { fetcher = fetch, clock = Date.now } = {}) {
    super();
    this.config = config;
    this.state = state;
    this.fetch = fetcher;
    this.clock = clock;
    this.cache = new OfflineCache(
      path.join(config.dataDir, "cache"),
      state,
      clock,
    );
    this.online = false;
    this.lastSuccessAt = null;
    this.lastDataAt = null;
    this.running = false;
    this.streamAbort = null;
    this.frames = [];
    this.failures = 0;
    this.retryAt = 0;
    this.feedEpoch = 0;
    this.feedRefresh = null;
  }
  async refreshFeed() {
    if (this.feedRefresh) return this.feedRefresh;
    if (!this.state.value.paired || !this.state.value.deviceId) return;
    this.feedRefresh = (async () => {
      let revision;
      do {
        revision = this.feedEpoch;
        await this.request(`/api/v1/devices/${this.state.value.deviceId}/feed`);
      } while (revision !== this.feedEpoch && this.state.value.paired);
    })().finally(() => {
      this.feedRefresh = null;
    });
    return this.feedRefresh;
  }
  async request(route, { method = "GET", body } = {}) {
    const epoch = this.cache.epoch,
      feedEpoch = this.feedEpoch,
      householdEpoch = this.cache.householdEpoch,
      privateChanged = () =>
        this.cache.privateKey(route) &&
        householdEpoch !== this.cache.householdEpoch,
      contextChanged = () => ({
        status: 409,
        body: {
          error: {
            code: "PRIVATE_CONTEXT_CHANGED",
            message: "Shared content changed; reload it.",
          },
        },
        headers: {},
        offline: false,
      });
    let failure;
    for (let attempt = 0; attempt < (method === "GET" ? 2 : 1); attempt++) {
      if (this.retryAt > this.clock()) {
        failure = new Error("Backend circuit is open");
        break;
      }
      try {
        const response = await this.fetch(
          new URL(route, this.config.backendUrl),
          {
            method,
            signal: AbortSignal.timeout(8000),
            redirect: "error",
            headers: {
              Accept: "application/json",
              ...(this.state.value.deviceToken
                ? { Authorization: "Bearer " + this.state.value.deviceToken }
                : {}),
              ...(body === undefined
                ? {}
                : { "Content-Type": "application/json" }),
            },
            ...(body === undefined ? {} : { body: JSON.stringify(body) }),
          },
        );
        let payload;
        try {
          payload = await responseJson(response);
        } catch {
          throw new Error("Invalid backend response");
        }
        if (
          response.status === 401 ||
          (response.status === 403 &&
            ![
              "DEVICE_HOUSEHOLD_REQUIRED",
              "HOUSEHOLD_OWNER_REQUIRED",
              "HOUSEHOLD_NOT_FOUND",
              "DEVICE_SCOPE_FORBIDDEN",
            ].includes(payload?.error?.code)) ||
          (response.status === 409 &&
            payload?.error?.code === "OWNERSHIP_CHANGED")
        ) {
          await this.cache.purge();
          this.frames = [];
          this.emit("unpaired");
          return {
            status: response.status,
            body: payload,
            headers: {},
            offline: false,
          };
        }
        if (response.status >= 500) throw new Error("Backend is unavailable");
        if (
          method === "GET" &&
          route.endsWith("/feed") &&
          feedEpoch !== this.feedEpoch
        )
          return {
            status: 409,
            body: {
              error: {
                code: "FEED_CHANGED",
                message: "The playlist changed; reload it.",
              },
            },
            headers: {},
            offline: false,
          };
        if (privateChanged()) return contextChanged();
        if (response.ok && epoch !== this.cache.epoch)
          return {
            status: 409,
            body: {
              error: {
                code: "OWNERSHIP_CHANGED",
                message: "Display ownership changed.",
              },
            },
            headers: {},
            offline: false,
          };
        this.online = true;
        this.failures = 0;
        this.retryAt = 0;
        this.lastSuccessAt = new Date(this.clock()).toISOString();
        if (response.ok && route.endsWith("/status") && payload?.device) {
          if (
            !payload.device.paired ||
            (this.state.value.generation !== undefined &&
              this.state.value.generation !== null &&
              this.state.value.generation !== payload.generation)
          )
            await this.cache.purge();
          await this.state.update({
            paired: payload.device.paired,
            generation: payload.generation,
          });
        }
        if (response.ok && method === "GET" && epoch === this.cache.epoch) {
          if (route.endsWith("/feed")) {
            await this.cache.claim(payload);
            for (const scene of payload.scenes ?? []) {
              const image = scene.type === "news" ? scene.data?.imageUrl : null;
              if (image) {
                const url = new URL(image, this.config.backendUrl),
                  match = /^\/api\/v1\/media\/([a-f0-9]{64})\.webp$/.exec(
                    url.pathname,
                  );
                if (match) {
                  scene.data.imageUrl = url.pathname;
                  void this.prefetchImage(match[1]);
                }
              }
            }
            await this.state.update({
              displaySettings: payload.displaySettings,
            });
            this.emit("settings", payload.displaySettings);
          }
          if (this.cache.valid()) {
            await this.cache.put(
              route,
              payload,
              {},
              payload.updatedAt ?? payload.generatedAt,
              route.endsWith("/feed") ? feedEpoch : undefined,
            );
            this.lastDataAt =
              payload.updatedAt ?? payload.generatedAt ?? this.lastSuccessAt;
            await this.state.update({ lastDataAt: this.lastDataAt });
          }
        }
        if (
          method === "GET" &&
          route.endsWith("/feed") &&
          feedEpoch !== this.feedEpoch
        )
          return {
            status: 409,
            body: {
              error: {
                code: "FEED_CHANGED",
                message: "The playlist changed; reload it.",
              },
            },
            headers: {},
            offline: false,
          };
        if (privateChanged()) return contextChanged();
        return {
          status: response.status,
          body: payload,
          headers: {},
          offline: false,
        };
      } catch (e) {
        failure = e;
        this.online = false;
        if (++this.failures >= 5) this.retryAt = this.clock() + 30000;
        if (attempt === 0 && method === "GET") await delay(200);
      }
    }
    if (privateChanged()) return contextChanged();
    if (method === "GET") {
      const entry = await this.cache.get(route);
      if (entry)
        return {
          status: 200,
          body:
            entry.body &&
            typeof entry.body === "object" &&
            !Array.isArray(entry.body)
              ? {
                  ...entry.body,
                  ...("stale" in entry.body ? { stale: true } : {}),
                }
              : entry.body,
          headers: { "X-Hommik-Offline": "true", "X-Data-As-Of": entry.asOf },
          offline: true,
        };
    }
    throw Object.assign(
      new Error("Backend unavailable; no valid offline data"),
      { status: 503, cause: failure },
    );
  }
  async json(route, options) {
    const response = await this.request(route, options);
    if (response.status >= 400)
      throw Object.assign(
        new Error(response.body?.error?.message ?? "Backend request failed"),
        { status: response.status },
      );
    return response.body;
  }
  async prefetchImage(key) {
    const epoch = this.cache.epoch;
    if (await this.cache.image(key)) return;
    try {
      const response = await this.fetch(
        new URL(`/api/v1/media/${key}.webp`, this.config.backendUrl),
        {
          headers: { Authorization: "Bearer " + this.state.value.deviceToken },
          signal: AbortSignal.timeout(8000),
          redirect: "error",
        },
      );
      if ([401, 403].includes(response.status)) {
        await this.cache.purge();
        return;
      }
      if (
        !response.ok ||
        !response.headers.get("content-type")?.startsWith("image/webp")
      )
        return;
      const parts = [];
      let total = 0;
      for await (const chunk of response.body) {
        total += chunk.length;
        if (total > 2 * 1024 * 1024) return;
        parts.push(chunk);
      }
      if (epoch === this.cache.epoch)
        await this.cache.putImage(key, Buffer.concat(parts));
    } catch {}
  }
  async stream() {
    this.running = true;
    while (this.running) {
      try {
        if (!this.state.value.deviceToken) {
          await delay(1000);
          continue;
        }
        this.streamAbort = new AbortController();
        const handshake = setTimeout(() => this.streamAbort?.abort(), 8000);
        let response;
        try {
          response = await this.fetch(
            new URL("/api/v1/stream", this.config.backendUrl),
            {
              signal: this.streamAbort.signal,
              redirect: "error",
              headers: {
                Authorization: "Bearer " + this.state.value.deviceToken,
                ...(this.state.value.lastEventId
                  ? { "Last-Event-ID": String(this.state.value.lastEventId) }
                  : {}),
              },
            },
          );
        } finally {
          clearTimeout(handshake);
        }
        if ([401, 403].includes(response.status)) {
          await this.cache.purge();
          this.emit("unpaired");
          throw new Error("Device credential rejected");
        }
        if (response.status === 409) {
          await this.state.update({ lastEventId: null });
          throw new Error("Replay expired");
        }
        if (
          !response.ok ||
          !response.headers.get("content-type")?.includes("text/event-stream")
        )
          throw new Error("Stream unavailable");
        let pending = "",
          lastChunk = this.clock();
        const watchdog = setInterval(() => {
          if (this.clock() - lastChunk > 60000) this.streamAbort?.abort();
        }, 10000);
        try {
          const decoder = new TextDecoder();
          for await (const chunk of response.body) {
            lastChunk = this.clock();
            pending += decoder
              .decode(chunk, { stream: true })
              .replace(/\r\n/g, "\n");
            if (pending.length > 2 * 1024 * 1024)
              throw new Error("Stream frame too large");
            let end;
            while ((end = pending.indexOf("\n\n")) >= 0) {
              const frame = pending.slice(0, end);
              pending = pending.slice(end + 2);
              const event = /^event: (.+)$/m.exec(frame)?.[1],
                id = /^id: (\d+)$/m.exec(frame)?.[1],
                data = frame
                  .split("\n")
                  .filter((l) => l.startsWith("data: "))
                  .map((l) => l.slice(6))
                  .join("\n");
              if (!event || !data) continue;
              const payload = JSON.parse(data);
              if (event === "device.unpaired") {
                await this.cache.purge();
                this.frames = [];
                this.emit("unpaired");
              }
              if (event === "device.paired") {
                await this.cache.purge();
                await this.state.update({
                  paired: true,
                  generation: payload.generation,
                });
                this.emit("paired");
              }
              if (event === "device.settings") {
                await this.state.update({ displaySettings: payload.settings });
                this.emit("settings", payload.settings);
              }
              if (event === "device.action")
                this.emit("action", payload.action);
              if (
                event === "device.feed.updated" &&
                payload.deviceId === this.state.value.deviceId &&
                payload.generation === this.state.value.generation
              ) {
                this.feedEpoch++;
                void this.refreshFeed().catch(() => {});
              }
              if (
                (event === "device.household.updated" &&
                  payload.reset === true) ||
                event === "device.agenda.updated"
              ) {
                await this.cache.invalidateHousehold();
                this.feedEpoch++;
                void this.refreshFeed().catch(() => {});
                this.frames = this.frames.filter(
                  (f) =>
                    ![
                      "device.household.updated",
                      "device.agenda.updated",
                    ].includes(f.event),
                );
                this.emit("household-reset");
              }
              if (id) await this.state.update({ lastEventId: Number(id) });
              const message = { id: id ?? null, event, data: payload };
              this.frames.push(message);
              if (this.frames.length > 256) this.frames.shift();
              this.emit("frame", message);
            }
          }
        } finally {
          clearInterval(watchdog);
        }
      } catch {
        if (this.running) await delay(3000);
      }
    }
  }
  stop() {
    this.running = false;
    this.streamAbort?.abort();
  }
  status(update = null) {
    const asOf = this.lastDataAt ?? this.state.value.lastDataAt ?? null,
      time = asOf
        ? new Intl.DateTimeFormat("et-EE", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: this.config.timezone,
          }).format(new Date(asOf))
        : null;
    return {
      deviceId: this.state.value.deviceId ?? null,
      online: this.online,
      lastSuccessAt: this.lastSuccessAt,
      lastDataAt: asOf,
      offline: !this.online,
      statusText_et: this.online
        ? "Ühendatud"
        : time
          ? `Ühendus puudub · andmed ${time} seisuga`
          : "Ühendus puudub · salvestatud andmeid pole",
      statusText_en: this.online
        ? "Connected"
        : time
          ? `Offline · data as of ${time}`
          : "Offline · no cached data",
      paired: Boolean(this.state.value.paired),
      update,
    };
  }
}
