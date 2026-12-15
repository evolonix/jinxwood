// The studio's catalog as the games read it: /catalog/v1.json.
//
// Every Jinxwood game carries its own list of the studio's games for "More
// from Jinxwood Games" (the card kit's StudioCatalog), and checks this file now
// and then to learn which of them are on sale. Released games stay listed
// without an app update: once a game is live in a store and GAMES says so, the
// games already installed show it as live at their next check.
//
// The file says only how each title is listed on each store and, where it is
// live, its store id. Every name, line and icon stays in the games, and they
// ignore any key they do not know. The address is versioned: a change to the
// shape that older games cannot read goes in /catalog/v2.json, and v1 keeps
// being written for them.
//
// Built from GAMES and COMING_SOON so the site and the games cannot disagree:
//
//   * a released game's store with live: true is "live", with its id read from
//     the store link;
//   * a released game's store with live: false is "coming-soon";
//   * a store a released game does not list at all is "hidden";
//   * every game in COMING_SOON is "coming-soon" on both stores.
//
// scripts/build-catalog.mjs writes it after `vite build`. Node loads this file
// directly, as it does seo.ts, so it imports with explicit .ts extensions and
// stays strip-safe.

import { COMING_SOON, GAMES, type StoreLink } from "./content.ts";

export const CATALOG_SCHEMA = 1;

/** Where the file is served, relative to the site's root. */
export const CATALOG_PATH = "catalog/v1.json";

export type CatalogListing = "hidden" | "coming-soon" | "live";

export interface CatalogStore {
  listing: CatalogListing;
  /** The App Store's numeric id or the Play package; only when live. */
  id?: string;
}

export interface CatalogTitle {
  key: string;
  appStore: CatalogStore;
  googlePlay: CatalogStore;
}

export interface Catalog {
  schema: number;
  titles: CatalogTitle[];
}

/** The kit's keys: lower-case letters and digits ("ginrummy", "rummy500"). */
const KEY = /^[a-z0-9]+$/;
/** An App Store id in a store link: ".../id6759009060". */
const APP_STORE_ID = /\/id(\d{6,12})(?:[/?#]|$)/;
/** The studio's Android packages, as the games accept them. */
const PLAY_PACKAGE = /^games\.jinxwood(\.[a-z][a-z0-9_]*)+$/;

function storeId(link: StoreLink, key: string): string {
  if (link.kind === "app-store") {
    const id = APP_STORE_ID.exec(link.url)?.[1];
    if (!id) throw new Error(`catalog: ${key}: no App Store id in ${link.url}`);
    return id;
  }
  const id = new URL(link.url).searchParams.get("id") ?? "";
  if (!PLAY_PACKAGE.test(id) || id.length > 100) {
    throw new Error(
      `catalog: ${key}: no games.jinxwood package in ${link.url}`,
    );
  }
  return id;
}

function released(
  stores: readonly StoreLink[],
  kind: StoreLink["kind"],
  key: string,
): CatalogStore {
  const matches = stores.filter((store) => store.kind === kind);
  if (matches.length > 1) {
    throw new Error(`catalog: ${key} lists ${kind} more than once`);
  }
  const link = matches[0];
  if (!link) return { listing: "hidden" };
  if (!link.live) return { listing: "coming-soon" };
  return { listing: "live", id: storeId(link, key) };
}

/** The catalog, checked: a missing, malformed or repeated key fails the build. */
export function buildCatalog(): Catalog {
  const titles: CatalogTitle[] = [
    ...GAMES.map((game) => ({
      key: game.catalogKey,
      appStore: released(game.stores, "app-store", game.catalogKey),
      googlePlay: released(game.stores, "google-play", game.catalogKey),
    })),
    ...COMING_SOON.map((game) => ({
      key: game.catalogKey,
      appStore: { listing: "coming-soon" as const },
      googlePlay: { listing: "coming-soon" as const },
    })),
  ];
  const seen = new Set<string>();
  for (const title of titles) {
    if (!KEY.test(title.key ?? "")) {
      throw new Error(`catalog: bad or missing catalogKey "${title.key}"`);
    }
    if (seen.has(title.key)) {
      throw new Error(`catalog: catalogKey "${title.key}" is used twice`);
    }
    seen.add(title.key);
  }
  return { schema: CATALOG_SCHEMA, titles };
}
