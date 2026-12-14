// Search titles and descriptions for the Cribbage pages. The site's own table
// (src/app/_lib/seo.ts) spreads these into PAGES, which is what gives each
// route its static HTML file and its sitemap entry.
//
// Node loads this file directly at build time, so the import below spells out
// its .ts extension and nothing here needs a bundler.

import { route } from "./routes.ts";

export const CRIBBAGE_PAGES: Record<
  string,
  { title: string; description: string }
> = {
  [route()]: {
    title: "Cribbage: Two-Handed, Classic Cribbage for iPhone and Android",
    description:
      "Classic two-player cribbage on a real pegboard for iPhone, iPad, Mac, Apple TV, and Android. A guided first game, a free Daily Deal, three AI opponents, and online play on Apple devices.",
  },
  [route("/how-to-play")]: {
    title: "How to Play Cribbage: the Complete Rules for Two Players",
    description:
      "Complete cribbage rules for two players: the deal and the crib, his heels, pegging to 31 with the Go, counting the show, flushes, his nobs, the board, and skunks.",
  },
  [route("/privacy")]: {
    title: "Cribbage: Two-Handed Privacy Policy",
    description:
      "Cribbage: Two-Handed collects nothing at all. No accounts, no analytics, no advertising, no tracking. Read the full privacy policy.",
  },
  [route("/terms")]: {
    title: "Cribbage: Two-Handed Terms of Use",
    description:
      "The terms for Cribbage: Two-Handed. Your license, the 14-day free trial and one-time unlock, online play, and the usual fine print, in plain words.",
  },
  [route("/support")]: {
    title: "Cribbage: Two-Handed Support",
    description:
      "Help with Cribbage: Two-Handed. Bug reports, Game Center and SharePlay troubleshooting, rules questions, and answers to the things that come up most.",
  },
};
