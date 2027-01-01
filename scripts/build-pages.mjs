import { execSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const rootDir = process.cwd()
const templatePath = path.join(rootDir, "index.template.html")
const indexPath = path.join(rootDir, "index.html")
const distDir = path.join(rootDir, "dist")
const rootAssetsDir = path.join(rootDir, "assets")

// Restore clean source HTML before building
fs.copyFileSync(templatePath, indexPath)

// Remove previous dist output
fs.rmSync(distDir, { recursive: true, force: true })

// Type-check and build
execSync("npx tsc -b && npx vite build", { stdio: "inherit", cwd: rootDir })

// Replace root GitHub Pages artifacts cleanly (avoids stale hashed assets)
fs.rmSync(rootAssetsDir, { recursive: true, force: true })

for (const entry of fs.readdirSync(distDir)) {
  const src = path.join(distDir, entry)
  const dest = path.join(rootDir, entry)
  fs.cpSync(src, dest, { recursive: true, force: true })
}

console.log("Built and synced dist/ to root for GitHub Pages.")
