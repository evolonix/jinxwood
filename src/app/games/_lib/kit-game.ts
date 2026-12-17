// The content of a game built on the Jinxwood card kit, which every such game's
// home page lays out the same way (_components/kit-home.tsx). Types only, so a
// game's content.ts can import them with `import type` and stay plain data.

import type {
  Badge,
  Device,
  Faq,
  Feature,
  Platform,
  Rule,
  Shot,
} from "./types";

export interface KitGame {
  app: {
    /** The store name: "Gin Rummy: Classic". */
    name: string;
    shortName: string;
    subtitle: string;
    /** Under the name in the hero: "Games · Card & Strategy". */
    category: string;
    /** The closing band's headline. */
    tagline: string;
    /** The line under it. */
    closer: string;
    /** The version the pages describe. */
    version: string;
  };
  /** Every device the game is made for, as search engines name them. */
  operatingSystems: string;
  hero: {
    headline: string;
    subhead: string;
    /** What settles "should I try it": the first is also the download bar's line. */
    trust: readonly string[];
  };
  /**
   * Tailwind classes in the game's own colors (index.css): the hero's
   * gradient stops, and a glow's text color.
   */
  theme: { hero: string; glow: string };
  platforms: readonly Platform[];
  features: {
    heading: string;
    intro: string;
    items: readonly Feature[];
  };
  /**
   * Left out while the game has no screenshots yet: the home page then goes
   * without the hero's picture, the gallery and the shot beside the rules.
   */
  screenshots?: {
    heading: string;
    intro: string;
    shots: readonly Shot[];
    devices: readonly Device[];
    /** The one in the hero, laid out sideways. */
    hero: Shot;
    /** Beside the rules summary. */
    rules: Shot;
  };
  /** "Before you download": the questions that stop someone short of the badge. */
  faqs: readonly Faq[];
  rules: {
    heading: string;
    intro: string;
    /** The link to the full rules page, as words in the intro. */
    linkText: string;
    steps: readonly Rule[];
    /** A small table beside the steps: what scores. */
    table: {
      title: string;
      rows: readonly { name: string; detail: string; points: string }[];
    };
    /** Small print under the summary: which rules the game follows. */
    note: string;
  };
  achievements: {
    heading: string;
    intro: string;
    items: readonly Badge[];
    leaderboards: readonly Badge[];
  };
}
