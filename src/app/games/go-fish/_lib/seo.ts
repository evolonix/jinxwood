// Search titles and descriptions for the Go Fish pages. The site's own table
// (src/app/_lib/seo.ts) spreads these into PAGES, which is what gives each
// route its static HTML file and its sitemap entry.
//
// Node loads this file directly at build time, so the import below spells out
// its .ts extension and nothing here needs a bundler.

import { route } from "./routes.ts";

export const GO_FISH_PAGES: Record<
  string,
  { title: string; description: string }
> = {
  [route()]: {
    title: "Go Fish: Classic, the Go Fish Card Game for iPhone and Android",
    description:
      "Classic Go Fish for iPhone, iPad, Mac, Apple TV, and Android. A guided first game, a free Daily Deal, three AI opponents with very different memories, and online play on Apple devices.",
  },
  [route("/how-to-play")]: {
    title: "How to Play Go Fish: Card Game Rules for Two Players",
    description:
      "Complete Go Fish rules for two players: the deal, asking for a rank, going fishing, books of four, winning, Best of Three, and house rules.",
  },
  [route("/privacy")]: {
    title: "Go Fish: Classic Privacy Policy",
    description:
      "Go Fish: Classic collects nothing at all. No accounts, no analytics, no advertising, no tracking. Read the full privacy policy.",
  },
  [route("/terms")]: {
    title: "Go Fish: Classic Terms of Use",
    description:
      "The terms for Go Fish: Classic. Your license, the 14-day free trial and one-time unlock, online play, and the usual fine print, in plain words.",
  },
  [route("/support")]: {
    title: "Go Fish: Classic Support",
    description:
      "Help with Go Fish: Classic. Bug reports, Game Center and SharePlay troubleshooting, rules questions, and answers to the things that come up most.",
  },
};
