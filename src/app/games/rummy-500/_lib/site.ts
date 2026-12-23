import type { GameSite } from "../../_lib/game-site";
import { GAME, PLAY, PLAY_URL, STORE, STORE_URL } from "./content";

/** What the shared game components need to know about Rummy 500 (layout.tsx). */
export const SITE: GameSite = {
  slug: "rummy-500",
  name: GAME.app.name,
  shortName: GAME.app.shortName,
  footerNote: "Rummy 500 is a card game for two. No wagering, no stakes.",
  getLine: GAME.hero.trust[0],
  // The store screenshots come with the store art, before submission.
  screenshots: false,
  appStore: { live: STORE.live, url: STORE.live ? STORE_URL : undefined },
  googlePlay: {
    live: PLAY.live,
    url: PLAY_URL,
    badge: "/img/google-play-badge.png",
  },
};
