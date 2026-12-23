// Search titles and descriptions for the Canasta pages. The site's own table
// (src/app/_lib/seo.ts) spreads these into PAGES, which is what gives each
// route its static HTML file and its sitemap entry.
//
// Node loads this file directly at build time, so the import below spells out
// its .ts extension and nothing here needs a bundler.

import { route } from "./routes.ts";

export const CANASTA_PAGES: Record<
  string,
  { title: string; description: string }
> = {
  [route()]: {
    title: "Canasta: Two-Handed, Classic Canasta for iPhone and Android",
    description:
      "Classic two-player Canasta for iPhone, iPad, Mac, Apple TV, and Android. A guided first deal, a free Daily Deal, three AI opponents, and online play on Apple devices.",
  },
  [route("/how-to-play")]: {
    title: "How to Play Canasta: the Complete Rules for Two Players",
    description:
      "Complete two-handed Canasta rules: the deal, wild cards, melds and canastas, taking the pile, the frozen pile, red and black threes, going out, scoring, and the game to 5,000.",
  },
  [route("/privacy")]: {
    title: "Canasta: Two-Handed Privacy Policy",
    description:
      "Canasta: Two-Handed collects nothing at all. No accounts, no analytics, no advertising, no tracking. Read the full privacy policy.",
  },
  [route("/terms")]: {
    title: "Canasta: Two-Handed Terms of Use",
    description:
      "The terms for Canasta: Two-Handed. Your license, the 14-day free trial and one-time unlock, online play, and the usual fine print, in plain words.",
  },
  [route("/support")]: {
    title: "Canasta: Two-Handed Support",
    description:
      "Help with Canasta: Two-Handed. Bug reports, Game Center and SharePlay troubleshooting, rules questions, and answers to the things that come up most.",
  },
};
