import { createContext, useContext } from "react";

/**
 * What the components shared by every game's pages need to know about the
 * game they are on: its names, where its pages and files live, and where it
 * is sold. Each game's layout provides one (GameSiteContext), so a badge, the
 * navigation bar or a screenshot frame never imports a game's own content.
 */
export interface GameSite {
  /** URL segment: the pages are at /games/<slug>, the files at /media/<slug>/. */
  slug: string;
  /** The store name, as players see it: "Pinochle: Two-Handed". */
  name: string;
  shortName: string;
  /** The second line of the game's closing band, under its promise. */
  footerNote: string;
  /** What the phone's download bar says under the game's name. */
  getLine: string;
  /**
   * False while the game has no screenshots yet (they come with its store
   * art): the navigation leaves out its Screenshots link. Leave it out once
   * the shots are in.
   */
  screenshots?: boolean;
  appStore: {
    /** False until the listing is public: no App Store badge or link shows. */
    live: boolean;
    /** The listing, once there is one. */
    url?: string;
    /** Custom product pages by key, each the listing's ?ppid= value. */
    pages?: Readonly<Record<string, string>>;
  };
  googlePlay: {
    /** False until the listing is public: no Google Play badge or link shows. */
    live: boolean;
    url: string;
    /** Google's own badge artwork. */
    badge: string;
  };
}

export const GameSiteContext = createContext<GameSite | null>(null);

/** The game whose pages these are. Only for use under a game's layout. */
export function useGameSite(): GameSite {
  const site = useContext(GameSiteContext);
  if (!site) throw new Error("useGameSite: no GameSiteContext above");
  return site;
}

/** The route of a game's home page. */
export function gameBase(site: GameSite): string {
  return `/games/${site.slug}`;
}

/** A route inside a game, from a path relative to it ("/support"). */
export function gameRoute(site: GameSite, path = "/"): string {
  return path === "/" ? gameBase(site) : `${gameBase(site)}${path}`;
}

/** URL for one of the game's files under public/media/<slug>/. */
export function gameAsset(site: GameSite, path: string): string {
  return `/media/${site.slug}/` + path.replace(/^\/+/, "");
}

/** The App Store listing, or one of its custom product pages. */
export function appStoreUrl(site: GameSite, page?: string): string {
  const url = site.appStore.url ?? "";
  const ppid = page ? site.appStore.pages?.[page] : undefined;
  return ppid ? `${url}?ppid=${ppid}` : url;
}

/** The id of the game's closing band, which the phone's download bar watches. */
export function gameFooterId(site: GameSite): string {
  return `${site.slug}-footer`;
}
