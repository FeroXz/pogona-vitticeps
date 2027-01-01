import path from "node:path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  base: "/pogona-vitticeps/",
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: "genetics", test: /[\\/]src[\\/]data[\\/](genetics|morphs)\.ts$/ }],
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
