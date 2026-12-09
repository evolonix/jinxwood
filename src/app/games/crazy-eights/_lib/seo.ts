// Search titles and descriptions for the Crazy Eights pages. The site's own
// table (src/app/_lib/seo.ts) spreads these into PAGES, which is what gives
// each route its static HTML file and its sitemap entry.
//
// Node loads this file directly at build time, so the import below spells out
// its .ts extension and nothing here needs a bundler.

import { route } from "./routes.ts";

export const CRAZY_EIGHTS_PAGES: Record<
  string,
  { title: string; description: string }
> = {
  [route()]: {
    title:
      "Crazy Eights: Classic, Two-Player Crazy Eights for iPhone and Android",
    description:
      "Classic two-player Crazy Eights for iPhone, iPad, Mac, Apple TV, and Android. A guided first game, a free Daily Deal, three AI opponents, and online play on Apple devices.",
  },
  [route("/how-to-play")]: {
    title: "How to Play Crazy Eights: the Complete Rules for Two Players",
    description:
      "Complete Crazy Eights rules for two players: the deal, matching suit or rank, wild eights and naming a suit, drawing, going out, scoring the cards left, and the game to 100.",
  },
  [route("/privacy")]: {
    title: "Crazy Eights: Classic Privacy Policy",
    description:
      "Crazy Eights: Classic collects nothing at all. No accounts, no analytics, no advertising, no tracking. Read the full privacy policy.",
  },
  [route("/terms")]: {
    title: "Crazy Eights: Classic Terms of Use",
    description:
      "The terms for Crazy Eights: Classic. Your license, the 14-day free trial and one-time unlock, online play, and the usual fine print, in plain words.",
  },
  [route("/support")]: {
    title: "Crazy Eights: Classic Support",
    description:
      "Help with Crazy Eights: Classic. Bug reports, Game Center and SharePlay troubleshooting, rules questions, and answers to the things that come up most.",
  },
};
