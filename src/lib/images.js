import fs from "node:fs";
import path from "node:path";

const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;
const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true });

function list(dir) {
  try {
    return fs.readdirSync(dir);
  } catch {
    return [];
  }
}

// Returns images from public/images/<folder>, sorted 1, 2, 3...
// Fallback: files directly in public/images that start with the folder name (hero.jpg)
export function getImages(folder) {
  const root = path.join(process.cwd(), "public", "images");

  const inFolder = list(path.join(root, folder))
    .filter((f) => IMAGE.test(f))
    .sort(byName)
    .map((f) => `/images/${folder}/${encodeURIComponent(f)}`);
  if (inFolder.length) return inFolder;

  return list(root)
    .filter((f) => IMAGE.test(f) && f.toLowerCase().startsWith(folder.toLowerCase()))
    .sort(byName)
    .map((f) => `/images/${encodeURIComponent(f)}`);
}