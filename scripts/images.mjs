import sharp from "sharp"
import { mkdir } from "node:fs/promises"

const out = "dist/images"
await mkdir(out, { recursive: true })
for (const [name, widths] of Object.entries({ hero: [480, 768, 1248], habitat: [480, 768, 1344] })) {
  const input = sharp("public/images/" + name + "-plate.jpg")
  for (const width of widths) {
    const resized = input.clone().resize({ width, withoutEnlargement: true })
    await Promise.all([
      resized.clone().webp({ quality: 82 }).toFile(out + "/" + name + "-" + width + ".webp"),
      resized.clone().avif({ quality: 58, effort: 4 }).toFile(out + "/" + name + "-" + width + ".avif"),
    ])
  }
  if (name === "hero") await input.resize(1200, 630).jpeg({ quality: 85, mozjpeg: true }).toFile(out + "/guide-preview.jpg")
}
