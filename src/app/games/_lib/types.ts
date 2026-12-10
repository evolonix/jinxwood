// The shapes a game's content takes, shared by every game's pages and the
// components they use. Types only: a game's content.ts may import them with
// `import type`, which Node erases when scripts/build-routes.mjs loads it.

export type PlatformIcon =
  | "iphone"
  | "ipad"
  | "mac"
  | "appletv"
  | "android"
  | "chromebook"
  | "androidtv";

export interface Platform {
  name: string;
  icon: PlatformIcon;
}

export type Device =
  | "iPhone"
  | "iPad"
  | "Mac"
  | "Apple TV"
  | "Android"
  | "Android tablet"
  | "Chromebook"
  | "Android TV";

export interface Shot {
  device: Device;
  platformIcon: PlatformIcon;
  label: string;
  /** Base filename under public/media/<game>/img/shots/ (without extension). */
  file: string;
  alt: string;
  /** Intrinsic aspect ratio (width / height) of the screenshot. */
  ratio: number;
}

export type FeatureIcon =
  | "cards"
  | "calendar"
  | "palette"
  | "cpu"
  | "globe"
  | "facetime"
  | "controller"
  | "trophy"
  | "book"
  | "shield";

export interface Feature {
  title: string;
  body: string;
  icon: FeatureIcon;
  /** The App Store custom product page that tells this feature's story. */
  storePage?: string;
}

export interface Faq {
  question: string;
  answer: string;
  /** Optional follow-up link rendered after the answer. */
  link?: { label: string; href: string };
}

export interface Rule {
  heading: string;
  body: string;
}

export interface Tip {
  heading: string;
  body: string;
}

/** A Game Center achievement or leaderboard: its art file and its title. */
export interface Badge {
  file: string;
  name: string;
}
