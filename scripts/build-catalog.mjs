// Writes dist/catalog/v1.json, the list of the studio's games that the games
// themselves read for "More from Jinxwood Games". What it says and how it is
// built from GAMES and COMING_SOON is in src/app/_lib/catalog.ts.
//
// Runs as part of `npm run build`, after `vite build`.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildCatalog, CATALOG_PATH } from "../src/app/_lib/catalog.ts";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const file = join(repoRoot, "dist", CATALOG_PATH);

const catalog = buildCatalog();
const body = JSON.stringify(catalog, null, 2) + "\n";
// The games refuse a file over 8 KB; stay well under it.
if (Buffer.byteLength(body) > 4096) {
  throw new Error(`build-catalog: ${CATALOG_PATH} is over 4 KB`);
}
await mkdir(dirname(file), { recursive: true });
await writeFile(file, body);

const live = catalog.titles
  .filter(
    (t) => t.appStore.listing === "live" || t.googlePlay.listing === "live",
  )
  .map((t) => t.key);
console.log(
  `build-catalog: wrote ${CATALOG_PATH} (${catalog.titles.length} titles; live: ${live.join(", ") || "none"})`,
);
