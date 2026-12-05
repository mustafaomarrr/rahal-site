import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// Design kit for the assemble boards (docs/RAHAL-ASSEMBLE-PROMPT.md). Not site code.
// One HTML entry per board; the build lands in design/boards/assemble/ so the design server serves it.
const root = import.meta.dirname
export const boards = ["index", "home", "services", "flights", "hotels", "esim", "payments", "offers", "help", "app", "guides", "guide"]

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(root, "./src"),
      "@live": resolve(root, "../../src/assets/live"),
      "@engine": resolve(root, "../../src"),
      "@boards": resolve(root, "../boards"),
      "@brand": resolve(root, "../../assets/brand"),
    },
  },
  server: { port: 4410, host: "127.0.0.1", fs: { allow: [resolve(root, "../..")] } },
  build: {
    outDir: "../boards/assemble",
    emptyOutDir: true,
    chunkSizeWarningLimit: 900,
    rollupOptions: { input: Object.fromEntries(boards.map((b) => [b, resolve(root, `${b}.html`)])) },
  },
})
