// Search titles and descriptions for the Gin Rummy pages. The site's own table
// (src/app/_lib/seo.ts) spreads these into PAGES, which is what gives each
// route its static HTML file and its sitemap entry.
//
// Node loads this file directly at build time, so the import below spells out
// its .ts extension and nothing here needs a bundler.

import { route } from "./routes.ts";

export const GIN_RUMMY_PAGES: Record<
  string,
  { title: string; description: string }
> = {
  [route()]: {
    title: "Gin Rummy: Classic, Two-Player Gin Rummy for iPhone and Android",
    description:
      "Classic two-player gin rummy for iPhone, iPad, Mac, Apple TV, and Android. A guided first game, a free Daily Deal, three AI opponents, and online play on Apple devices.",
  },
  [route("/how-to-play")]: {
    title: "How to Play Gin Rummy: the Complete Rules for Two Players",
    description:
      "Complete gin rummy rules for two players: the deal, sets and runs, deadwood, knocking, laying off, gin and the undercut, scoring each hand, and the game to 100.",
  },
  [route("/privacy")]: {
    title: "Gin Rummy: Classic Privacy Policy",
    description:
      "Gin Rummy: Classic collects nothing at all. No accounts, no analytics, no advertising, no tracking. Read the full privacy policy.",
  },
  [route("/terms")]: {
    title: "Gin Rummy: Classic Terms of Use",
    description:
      "The terms for Gin Rummy: Classic. Your license, the 14-day free trial and one-time unlock, online play, and the usual fine print, in plain words.",
  },
  [route("/support")]: {
    title: "Gin Rummy: Classic Support",
    description:
      "Help with Gin Rummy: Classic. Bug reports, Game Center and SharePlay troubleshooting, rules questions, and answers to the things that come up most.",
  },
};
