import type { GameSite } from "../../_lib/game-site";
import { asset } from "./asset";
import { APP, HERO, PLAY, PLAY_URL, STORE_PAGES, STORE_URL } from "./content";

/** What the shared game components need to know about Pinochle (layout.tsx). */
export const SITE: GameSite = {
  slug: "pinochle",
  name: APP.name,
  shortName: APP.shortName,
  footerNote: "Pinochle is a trick-taking card game. No wagering, no stakes.",
  getLine: HERO.trust[0],
  appStore: { live: true, url: STORE_URL, pages: STORE_PAGES },
  googlePlay: {
    live: PLAY.live,
    url: PLAY_URL,
    badge: asset("img/google-play-badge.png"),
  },
};
