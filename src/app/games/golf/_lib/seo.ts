// Search titles and descriptions for the Golf pages. The site's own table
// (src/app/_lib/seo.ts) spreads these into PAGES, which is what gives each
// route its static HTML file and its sitemap entry.
//
// Node loads this file directly at build time, so the import below spells out
// its .ts extension and nothing here needs a bundler.

import { route } from "./routes.ts";

export const GOLF_PAGES: Record<
  string,
  { title: string; description: string }
> = {
  [route()]: {
    title: "Golf: Six-Card, the Classic Golf Card Game for iPhone and Android",
    description:
      "The classic six-card golf card game for iPhone, iPad, Mac, Apple TV, and Android. A guided first game, a free Daily Deal, three AI opponents, and online play on Apple devices.",
  },
  [route("/how-to-play")]: {
    title: "How to Play Golf, the Card Game: Six-Card Golf Rules for Two",
    description:
      "Complete six-card golf rules for two players: the deal, what each card scores, pairs in a column, swapping, going out, the nine-hole match, and house rules.",
  },
  [route("/privacy")]: {
    title: "Golf: Six-Card Privacy Policy",
    description:
      "Golf: Six-Card collects nothing at all. No accounts, no analytics, no advertising, no tracking. Read the full privacy policy.",
  },
  [route("/terms")]: {
    title: "Golf: Six-Card Terms of Use",
    description:
      "The terms for Golf: Six-Card. Your license, the 14-day free trial and one-time unlock, online play, and the usual fine print, in plain words.",
  },
  [route("/support")]: {
    title: "Golf: Six-Card Support",
    description:
      "Help with Golf: Six-Card. Bug reports, Game Center and SharePlay troubleshooting, rules questions, and answers to the things that come up most.",
  },
};
