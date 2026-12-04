import fs from "node:fs";
import path from "node:path";

const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;

// Returns every image in public/images/<folder>, sorted 1, 2, 3...
export function getImages(folder) {
  const dir = path.join(process.cwd(), "public", "images", folder);
  try {
    return fs
      .readdirSync(dir)
      .filter((file) => IMAGE.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => `/images/${folder}/${file}`);
  } catch {
    return [];
  }
}