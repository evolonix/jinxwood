// Search titles and descriptions for the Rummy 500 pages. The site's own table
// (src/app/_lib/seo.ts) spreads these into PAGES, which is what gives each
// route its static HTML file and its sitemap entry.
//
// Node loads this file directly at build time, so the import below spells out
// its .ts extension and nothing here needs a bundler.

import { route } from "./routes.ts";

export const RUMMY_500_PAGES: Record<
  string,
  { title: string; description: string }
> = {
  [route()]: {
    title: "Rummy 500: Classic, Two-Player Rummy 500 for iPhone and Android",
    description:
      "Classic two-player Rummy 500 for iPhone, iPad, Mac, Apple TV, and Android. A guided first hand, a free Daily Deal, three AI opponents, and online play on Apple devices.",
  },
  [route("/how-to-play")]: {
    title: "How to Play Rummy 500: the Complete Rules for Two Players",
    description:
      "Complete Rummy 500 rules for two players: the deal, sets and runs, aces high or low, taking from the spread discard pile, laying off, going out, scoring, and the game to 500.",
  },
  [route("/privacy")]: {
    title: "Rummy 500: Classic Privacy Policy",
    description:
      "Rummy 500: Classic collects nothing at all. No accounts, no analytics, no advertising, no tracking. Read the full privacy policy.",
  },
  [route("/terms")]: {
    title: "Rummy 500: Classic Terms of Use",
    description:
      "The terms for Rummy 500: Classic. Your license, the 14-day free trial and one-time unlock, online play, and the usual fine print, in plain words.",
  },
  [route("/support")]: {
    title: "Rummy 500: Classic Support",
    description:
      "Help with Rummy 500: Classic. Bug reports, Game Center and SharePlay troubleshooting, rules questions, and answers to the things that come up most.",
  },
};
