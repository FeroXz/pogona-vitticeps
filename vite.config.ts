import path from "node:path"
import { readFileSync } from "node:fs"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), {
    name: "source-html",
    transformIndexHtml: {
      order: "pre",
      handler: () => readFileSync(path.resolve(import.meta.dirname, "index.template.html"), "utf8"),
    },
  }],
  base: "/pogona-vitticeps/",
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "genetics", test: /[\\/]src[\\/]data[\\/](genetics|morphs|morphImages)\.ts$/ },
            { name: "react", test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
})
