import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { Plugin } from "vite";

// Longest side in pixels, about twice the largest size shown on the site.
const MAX_SIZE: Record<string, number> = { people: 480, slides: 1800, projects: 1800 };

// Shrinks the photos in the build output, so people can add pictures straight
// from a phone. File names stay the same and the originals in public/ are never
// touched. Re-encoding also removes metadata such as GPS location.
export function optimizeImages(): Plugin {
  let outDir = "";
  let written = false;

  async function optimize(file: string, max: number) {
    const input = await fs.readFile(file);
    const image = sharp(input).autoOrient().resize(max, max, { fit: "inside", withoutEnlargement: true });
    const output = await (/\.png$/i.test(file)
      ? image.png({ palette: true, quality: 92, effort: 7 })
      : image.jpeg({ quality: 80, mozjpeg: true })
    ).toBuffer();
    const { exif } = await sharp(input).metadata();
    if (output.length < input.length || exif) await fs.writeFile(file, output);
  }

  return {
    name: "optimize-images",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    writeBundle() {
      written = true;
    },
    async closeBundle() {
      // Also called after a failed build, when there is nothing to optimize.
      if (!written) return;
      const jobs: Promise<void>[] = [];
      for (const [folder, max] of Object.entries(MAX_SIZE)) {
        const dir = path.join(outDir, "images", folder);
        for (const name of await fs.readdir(dir)) {
          if (/\.(png|jpe?g)$/i.test(name)) jobs.push(optimize(path.join(dir, name), max));
        }
      }
      await Promise.all(jobs);
      this.info(`optimized ${jobs.length} images`);
    },
  };
}
