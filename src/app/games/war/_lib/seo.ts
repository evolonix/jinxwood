// Search titles and descriptions for the War pages. The site's own table
// (src/app/_lib/seo.ts) spreads these into PAGES, which is what gives each
// route its static HTML file and its sitemap entry.
//
// Node loads this file directly at build time, so the import below spells out
// its .ts extension and nothing here needs a bundler.

import { route } from "./routes.ts";

export const WAR_PAGES: Record<string, { title: string; description: string }> =
  {
    [route()]: {
      title: "War: Classic, the War Card Game for iPhone and Android",
      description:
        "Classic War, free forever, plus Three-Card War, where every battle is your choice. For iPhone, iPad, Mac, Apple TV, and Android, with a free Daily Deal and online play on Apple devices.",
    },
    [route("/how-to-play")]: {
      title: "How to Play War, the Card Game: Rules for Two Players",
      description:
        "Complete rules of War for two players: the deal, a battle, what happens on a tie, Quick War and Full War, Three-Card War, and house rules.",
    },
    [route("/privacy")]: {
      title: "War: Classic Privacy Policy",
      description:
        "War: Classic collects nothing at all. No accounts, no analytics, no advertising, no tracking. Read the full privacy policy.",
    },
    [route("/terms")]: {
      title: "War: Classic Terms of Use",
      description:
        "The terms for War: Classic. Your license, free classic War, the 14-day free trial and one-time unlock, online play, and the usual fine print, in plain words.",
    },
    [route("/support")]: {
      title: "War: Classic Support",
      description:
        "Help with War: Classic. Bug reports, Game Center and SharePlay troubleshooting, rules questions, and answers to the things that come up most.",
    },
  };
