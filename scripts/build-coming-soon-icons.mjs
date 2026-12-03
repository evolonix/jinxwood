// Copies the app icon of each game in COMING_SOON (src/app/_lib/content.ts)
// into public/media/<slug>/img/app-icon.webp, the same way
// build-pinochle-assets.mjs does Pinochle's: 512 pixels, square (the page
// rounds the corners).
//
//   <games dir>/<repo>/Assets/Icons/icon-1024.png  ->  public/media/<slug>/img/app-icon.webp
//
// The game repos are expected beside this one; set GAMES_DIR to the folder
// that holds them if they live elsewhere. The outputs are committed, so CI
// never needs the game repos. Run it again when a game's icon changes.
//
// Run with: npm run build:coming-soon

import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const GAMES_DIR = process.env.GAMES_DIR || join(repoRoot, "..");

/** Each coming-soon game's slug on this site and its repo's folder name. */
const GAMES = [
  { slug: "gin-rummy", repo: "gin-rummy" },
  { slug: "crazy-eights", repo: "crazy-eights" },
];

let missing = 0;
for (const { slug, repo } of GAMES) {
  const src = join(GAMES_DIR, repo, "Assets", "Icons", "icon-1024.png");
  if (!existsSync(src)) {
    console.error(`  ${slug}: no icon at ${src}`);
    missing += 1;
    continue;
  }
  const out = join(repoRoot, "public", "media", slug, "img");
  await mkdir(out, { recursive: true });
  await sharp(src)
    .resize(512, 512)
    .webp({ quality: 90 })
    .toFile(join(out, "app-icon.webp"));
  console.log(`  ${slug}: -> public/media/${slug}/img/app-icon.webp`);
}
if (missing) process.exit(1);
