// Where the Golf pages sit inside the Jinxwood site. Pages and links name
// a path relative to the game ("/support") and route() places it.
//
// scripts/build-routes.mjs loads this file directly in Node (through seo.ts),
// so keep it plain: no imports, no import.meta.

export const GOLF_BASE = "/games/golf";

/** The site route for one of the game's pages; no argument is the game's home. */
export function route(path = "/"): string {
  return path === "/" ? GOLF_BASE : `${GOLF_BASE}${path}`;
}
