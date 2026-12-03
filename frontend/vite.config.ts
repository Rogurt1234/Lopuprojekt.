import { defineConfig, loadEnv, type ProxyOptions } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const target =
    process.env.VITE_API_PROXY_TARGET ||
    env.VITE_API_PROXY_TARGET ||
    "http://127.0.0.1:3001";
  const apiProxy: ProxyOptions = {
    target,
    changeOrigin: false,
    configure(proxy) {
      proxy.on("error", (_error, _request, response) => {
        if (
          !("writeHead" in response) ||
          response.headersSent ||
          response.writableEnded
        )
          return;
        response.writeHead(502, {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        });
        response.end(
          JSON.stringify({
            error: {
              code: "BACKEND_UNREACHABLE",
              message: "Backend ei vasta – käivita npm run dev:all",
            },
          }),
        );
      });
    },
  };
  return {
    plugins: [react()],
    server: {
      port: 5173,
      strictPort: true,
      proxy: { "/api": apiProxy, "/health": apiProxy },
    },
    preview: {
      port: 5173,
      strictPort: true,
      proxy: { "/api": apiProxy, "/health": apiProxy },
    },
  };
});
