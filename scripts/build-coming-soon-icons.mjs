// Copies the app icon of each game in COMING_SOON (src/app/_lib/content.ts)
// into public/media/<slug>/img/app-icon.webp, the same way
// build-pinochle-assets.mjs does Pinochle's: 512 pixels, square (the page
// rounds the corners).
//
//   <games dir>/<repo>/Assets/Icons/icon-1024.png  ->  public/media/<slug>/img/app-icon.webp
//
// A game that is only a plan so far has no app yet; its icon is the first bake
// of its icon idea, <repo>/Docs/icon-idea.png, until the game has its own
// (Golf's is the reworked grid in Docs/icon-idea-2.png).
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

const APP_ICON = join("Assets", "Icons", "icon-1024.png");
const ICON_IDEA = join("Docs", "icon-idea.png");

/** Each coming-soon game's slug on this site, its repo's folder name and where
 *  its icon is in that folder. */
const GAMES = [
  { slug: "gin-rummy", repo: "gin-rummy", icon: APP_ICON },
  { slug: "crazy-eights", repo: "crazy-eights", icon: APP_ICON },
  { slug: "cribbage", repo: "cribbage", icon: ICON_IDEA },
  { slug: "golf", repo: "golf", icon: join("Docs", "icon-idea-2.png") },
  { slug: "war", repo: "war", icon: ICON_IDEA },
  { slug: "rummy-500", repo: "rummy-500", icon: ICON_IDEA },
  { slug: "canasta", repo: "canasta", icon: ICON_IDEA },
  { slug: "go-fish", repo: "go-fish", icon: ICON_IDEA },
];

let missing = 0;
for (const { slug, repo, icon } of GAMES) {
  const src = join(GAMES_DIR, repo, icon);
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
