// Everything the Golf pages say, sourced from the game's store listing kits
// (Docs/StoreListing.md and Docs/PlayListing.md in the golf repo), its Game
// Center copy (Docs/GameCenter-Copy.md), its design plan's rules
// (Docs/GameDesignPlan.md, section 3) and its in-game How to Play
// (MenuView.Rules.cs and HouseRules.cs). The rules prose itself is on
// how-to-play/page.tsx.
//
// Like Gin Rummy's, this file is not loaded by scripts/build-routes.mjs:
// seo.ts spells its titles out, so this one may import shared helpers.

import type { KitPrivacyFacts } from "../../_components/kit-privacy";
import type { KitTermsFacts } from "../../_components/kit-terms";
import type { KitGame } from "../../_lib/kit-game";
import { kitHeroShot, kitShots, type Scene } from "../../_lib/kit-shots";
import type { Badge, Faq, Platform, Tip } from "../../_lib/types";

/* -- The stores ----------------------------------------------------------- */
// Golf is in neither store yet, so the pages show "Coming soon" where the
// badges go. When a listing opens, set its `live`; the badges, the support
// page's store links and the structured data follow. The App Store record
// exists (App Store Connect, App Information, "Apple ID").
export const STORE = {
  live: false,
  appId: "6845086610",
  slug: "golf-six-card",
  /** The version the pages describe. */
  version: "1.0",
} as const;

export const STORE_URL = `https://apps.apple.com/app/${STORE.slug}/id${STORE.appId}`;

export const PLAY = {
  packageName: "games.jinxwood.golf",
  live: false,
} as const;

export const PLAY_URL = `https://play.google.com/store/apps/details?id=${PLAY.packageName}`;

/** Every device the game is made for, as a sentence list. */
export const PLATFORM_LIST = "iPhone, iPad, Mac, Apple TV, and Android";

export const PLATFORMS: Platform[] = [
  { name: "iPhone", icon: "iphone" },
  { name: "iPad", icon: "ipad" },
  { name: "Mac", icon: "mac" },
  { name: "Apple TV", icon: "appletv" },
  { name: "Android", icon: "android" },
  { name: "Chromebook", icon: "chromebook" },
  { name: "Android TV", icon: "androidtv" },
];

/* -- Screenshots ---------------------------------------------------------- */
// The game's raw store captures (Builds/store-raw/ in the game repo, made by
// tools/store-shots.zsh), optimized into public/media/golf/img/shots/. The
// scenes are the store's, in its order (Docs/StoreListing.md), leaving out the
// rules, stats and rewards panels; Google Play's are the same minus online
// play (Docs/PlayListing.md).
const CLASSIC: Scene = {
  key: "classic",
  label: "Classic play",
  alt: "A hole against the computer, with both grids of six cards and the running scores",
};
const DAILY: Scene = {
  key: "daily",
  label: "Daily Deal",
  alt: "The home screen with today's Daily Deal and Jinx's score to beat",
};
const TUTORIAL: Scene = {
  key: "tutorial",
  label: "Guided first game",
  alt: "A guided-first-game tip explaining the next move",
};
const ONLINE: Scene = {
  key: "online",
  label: "Online play",
  alt: "An online Game Center match in progress",
};
const CARD: Scene = {
  key: "card",
  label: "The scorecard",
  alt: "The scorecard after a hole, laid out like a golf card with a column for each hole",
};
const TABLES: Scene = {
  key: "tables",
  label: "Table themes",
  alt: "The pause menu with table theme, card back, and game speed choices",
};

const { shots: SHOTS, devices: DEVICES } = kitShots(
  [CLASSIC, DAILY, TUTORIAL, ONLINE, CARD, TABLES],
  [CLASSIC, DAILY, TUTORIAL, CARD, TABLES],
);
export { DEVICES, SHOTS };

/** Beside the rules, and at the end of the full rules: the scorecard. */
export const RULES_SHOT = SHOTS.find((s) => s.file === "mac-card")!;

/* -- Game Center and Google Play Games ------------------------------------ */
// Card artwork baked by the game's GameCenterArtBaker into Docs/gc-assets/,
// optimized into public/media/golf/img/gc/*.webp. Names are the game's own
// (Docs/GameCenter-Copy.md).
export const ACHIEVEMENTS: Badge[] = [
  { file: "ach.first_win", name: "Welcome to the Table" },
  { file: "ach.below_zero", name: "Under Par" },
  { file: "ach.all_paired", name: "All Square" },
  { file: "ach.hole_by_20", name: "Twenty Clear" },
  { file: "ach.shutout", name: "Clean Sweep" },
  { file: "ach.low_nine", name: "Low Round" },
  { file: "ach.beat_ivy", name: "Lesson Learned" },
  { file: "ach.beat_hazel", name: "Hazel Remembers" },
  { file: "ach.beat_jinx", name: "Jinxed" },
  { file: "ach.wins_10", name: "Regular" },
  { file: "ach.wins_50", name: "Club Champion" },
  { file: "ach.daily_7", name: "Daily Habit" },
  { file: "ach.daily_30", name: "Standing Appointment" },
  { file: "ach.online_win", name: "Table for Two" },
  { file: "ach.everywhere", name: "Any Table, Anywhere" },
];

export const LEADERBOARDS: Badge[] = [
  { file: "lb.wins.total", name: "Total Match Wins" },
  { file: "lb.wins.weekly", name: "Weekly Wins" },
  { file: "lb.streak.best", name: "Longest Win Streak" },
  { file: "lb.nine.best", name: "Best Nine" },
  { file: "lb.pairs.total", name: "Paired Columns" },
];

/* -- The home page -------------------------------------------------------- */
const TRUST = [
  "Free to try for 14 days",
  "One purchase, no subscription, no ads",
  "Never played? The first game teaches you",
] as const;

export const GAME: KitGame = {
  app: {
    name: "Golf: Six-Card",
    shortName: "Golf",
    subtitle: "The card game where low wins",
    category: "Games · Card & Family",
    tagline: "Six cards, two players, nine holes.",
    closer: "Keep it low.",
    version: STORE.version,
  },
  operatingSystems: "iOS, iPadOS, macOS, tvOS, Android, ChromeOS",
  hero: {
    headline: "Golf, the card game where low wins",
    subhead: `Three computer opponents, a free Daily Deal, and a guided first game that teaches you as you play. On ${PLATFORM_LIST}.`,
    trust: TRUST,
  },
  theme: {
    hero: "from-golf-600 via-golf-800 to-golf-950",
    glow: "text-golf-600/40",
  },
  platforms: PLATFORMS,
  features: {
    heading: "Everything a golf player wants",
    intro:
      "The classic six-card rules, opponents that know when to go out, and the scoring done for you, so every turn comes down to one question: keep the card you know, or trade it for one you can't see?",
    items: [
      {
        title: "The classic rules",
        body: "Kings are zero, twos are minus two, and a pair in a column scores nothing at all. Want a twist? Turn one when you pass, a going-out penalty, four of a kind for minus 10, Eighteen Holes, and four-card or nine-card grids are a switch away.",
        icon: "cards",
      },
      {
        title: "A guided first game",
        body: "New to Golf? Play three real holes with a short tip at each step. A running score shows what your face-up cards are worth, a glow marks any swap that makes a pair, and against Ivy, the Easy opponent, a suggested play and undo are there when you want them.",
        icon: "book",
      },
      {
        title: "The Daily Deal",
        body: "One hole a day, the same cards for everyone, and free for good. Match or beat Jinx's score on those cards to win gold. Build a streak, with streak freezes for the days life gets in the way.",
        icon: "calendar",
      },
      {
        title: "Three opponents, and a ladder",
        body: "Ivy, Hazel, and Jinx run from a friendly beginner who trades for anything lower to a card counter who knows exactly when the hole is over. Beat each one three times to earn a new look. After every hole, a coach names your costliest slip.",
        icon: "cpu",
      },
      {
        title: "Online, and on FaceTime",
        body: "Find a quick match or invite a friend through Game Center, or deal in on a FaceTime call with SharePlay on iPhone, iPad, and Mac. (Apple devices only.)",
        icon: "globe",
      },
      {
        title: "Make it yours",
        body: "Nine table themes, card backs in six patterns and ten colors, three game speeds, and haptics on iPhone and Android phones. Four of those looks can only be won: the Heather and Claret colors, the Clubhouse table, and the Argyle card back.",
        icon: "palette",
      },
      {
        title: "Made for the living room",
        body: "Full game-controller support, VoiceOver and TalkBack throughout, and a layout built to be read and steered from the couch on Apple TV and Android TV.",
        icon: "controller",
      },
      {
        title: "No ads, no tracking",
        body: "No ads, no tracking, and no subscription. One purchase covers every device on the store you bought it from. Just cards.",
        icon: "shield",
      },
    ],
  },
  screenshots: {
    heading: "Six cards, every screen",
    intro:
      "Classic six-card golf on a clean, minimal deck, on Apple and Android phones, tablets, computers, and TVs.",
    shots: SHOTS,
    devices: DEVICES,
    hero: kitHeroShot(CLASSIC),
    rules: RULES_SHOT,
  },
  faqs: [
    {
      question: "When can I get it?",
      answer:
        "Soon. Golf is on its way to the App Store and Google Play, and the store badges will appear on this page the day it's available.",
    },
    {
      question: "What does it cost?",
      answer:
        "Nothing to start: every opponent and mode is free for 14 days from the moment you start the trial. After that, one purchase unlocks the full game for good, with no subscription and no ads. The Daily Deal and the guided first game stay free either way. The store shows the price in your currency before you buy.",
    },
    {
      question: "Which golf rules does it use?",
      answer:
        "The classic six-card rules for two: six cards each in two rows of three, two of them turned up to start, kings worth 0 and twos minus 2, and a pair in a column worth nothing. When one player turns their last card, the other gets one more turn. Play a single hole or nine. House rules are there when you want them: turn one when you pass, a going-out penalty, four of a kind, Eighteen Holes, and four-card or nine-card grids.",
      link: { label: "Read the full rules", href: "/how-to-play" },
    },
    {
      question: "I've never played. Can I learn here?",
      answer:
        "Yes. A guided first game teaches you three real holes, one short tip at a time. A running score shows what your face-up cards are worth, a glow marks any swap that makes a pair, Ivy, the Easy opponent, points out a good play when you're stuck, and a coach names your costliest slip after every hole. How to Play shows every rule in real cards.",
    },
    {
      question: "Can I play with family and friends?",
      answer:
        "Yes, on Apple devices. Play online through Game Center with a quick match or an invite, or on a FaceTime call with SharePlay on iPhone, iPad, and Mac. Online play is part of the one-time unlock once the trial ends. It isn't on Android.",
    },
    {
      question: "Does it work offline?",
      answer:
        "Yes. Playing the computer needs no connection and no account. You need the internet only to start the trial, buy the unlock, or play online.",
    },
    {
      question: "Is it easy to see and use?",
      answer:
        "Each suit has its own color, so spades, hearts, clubs, and diamonds never blur together, and the running score keeps count of every card showing. VoiceOver and TalkBack read every card and play. On Apple TV and Android TV, the game is built to be read from the couch and played with a remote or a controller.",
    },
    {
      question: "What happens to my data?",
      answer:
        "Nothing is collected. Your games and settings stay on your device; your Game Center scores belong to your Apple Account, and Google Play Games scores to your Google Account.",
    },
    {
      question: "Does my purchase work on both iPhone and Android?",
      answer:
        "No, the App Store and Google Play sell separately, so an unlock bought on one doesn't carry to the other. Within each, one purchase covers all your devices, and the Daily Deal and the guided first game are free on both.",
    },
  ],
  rules: {
    heading: "The game in six steps",
    intro:
      "Golf is a race to the lowest score. Here's the shape of it, from the deal to the ninth hole.",
    linkText: "complete six-card golf rules",
    steps: [
      {
        heading: "The cards",
        body: "One 52-card deck. Kings score 0 and twos minus 2. Aces are 1, jacks and queens 10, and every other card its number.",
      },
      {
        heading: "The deal",
        body: "Six cards each, face down in two rows of three. Both players turn any two of their own cards face up, and the next card starts the discard pile.",
      },
      {
        heading: "A turn",
        body: "Draw the top card of the stock or of the discard pile, then swap it for any of your cards, face up or face down. A card from the stock may go straight to the discard pile instead.",
      },
      {
        heading: "Pairs",
        body: "Two cards of the same rank in one column score 0, whatever their rank, so a pair of queens saves 20.",
      },
      {
        heading: "Going out",
        body: "Turn your last face-down card and you've gone out. The other player has one more turn, then every card turns face up and the hole is scored.",
      },
      {
        heading: "The match",
        body: "Play a single hole, or nine. The lowest total wins, and a tied match plays one more hole at a time until it's settled.",
      },
    ],
    table: {
      title: "Scoring",
      rows: [
        { name: "King", detail: "the best card", points: "0" },
        { name: "Two", detail: "below zero", points: "−2" },
        { name: "Ace", detail: "always low", points: "1" },
        { name: "3 to 10", detail: "their number", points: "3 to 10" },
        { name: "Jack, queen", detail: "face cards", points: "10" },
        { name: "Pair", detail: "same rank in a column", points: "0" },
      ],
    },
    note: "Follows the classic six-card golf rules, with the gaps filled by common convention.",
  },
  achievements: {
    heading: "Achievements to chase",
    intro:
      "Fifteen on Game Center, thirteen on Google Play Games. Wins, streaks, low holes, and paired columns earn them, and five leaderboards on each rank you against other players.",
    items: ACHIEVEMENTS,
    leaderboards: LEADERBOARDS,
  },
};

/* -- The full rules page (/how-to-play) ----------------------------------- */
// The prose is on how-to-play/page.tsx; the tables and questions live here.
// Every value is the game's own default rules (GameDesignPlan.md, section 3).

/** The at-a-glance table at the top of /how-to-play. */
export const RULES_FACTS: { term: string; value: string }[] = [
  { term: "Players", value: "2" },
  { term: "Deck", value: "52 cards, no jokers" },
  { term: "Dealt", value: "6 cards each, face down, two turned up" },
  { term: "Goal", value: "The lowest score" },
  { term: "Match", value: "Nine holes, or a single hole" },
  { term: "A hole takes", value: "About two minutes" },
];

/** What each card scores. */
export const CARD_VALUES: readonly (readonly [string, string, string])[] = [
  ["King", "the best card in the deck", "0"],
  ["Two", "the only card below zero", "−2"],
  ["Ace", "always low", "1"],
  ["10 down to 3", "their number", "10 to 3"],
  ["Jack, queen", "face cards", "10"],
];

/** How a column scores. */
export const COLUMN_SCORES: readonly (readonly [string, string, string])[] = [
  ["A pair", "two cards of the same rank in one column", "0"],
  ["A pair of twos", "also 0, which is worth less than the twos apart", "0"],
  ["No pair", "both cards count", "the two cards added"],
];

/** The house rules and layouts, as the game's House Rules screen words them. */
export const HOUSE_RULES: readonly (readonly [string, string])[] = [
  [
    "Turn one when you pass",
    "If you discard the card you drew, turn one of your face-down cards.",
  ],
  [
    "Going-out penalty",
    "If you end the hole and the other player's score is lower, add 10 to yours.",
  ],
  [
    "Four of a kind",
    "Two columns paired in the same rank score minus 10 between them.",
  ],
  ["Eighteen holes", "A long game: 18 holes in place of 9."],
];

export const RULES_TIPS: Tip[] = [
  {
    heading: "Chase the pair",
    body: "A matching card in the column above or below wipes both to zero. A pair of jacks saves 20 points, more than any single swap can.",
  },
  {
    heading: "Know when to go blind",
    body: "A face-down card is worth about 5 on average. Swapping a 9 or a jack into it is a gamble; swapping a king or a two into it almost never is.",
  },
  {
    heading: "Watch their columns",
    body: "Before you discard, look across the table. The card you throw away may be the one that pairs your opponent's column.",
  },
  {
    heading: "Go out on your terms",
    body: "Your opponent gets one more turn after you go out. Go out when your total is low, or when theirs is about to drop. With a high card still showing, one more turn is often worth the wait.",
  },
];

export const RULES_FAQS: Faq[] = [
  {
    question: "How many cards do you deal in six-card golf?",
    answer:
      "Six cards each, face down, in two rows of three. Each player turns any two of their own cards face up, and the next card from the deck starts the discard pile.",
  },
  {
    question: "What is a king worth in golf?",
    answer:
      "Zero. Kings are the best card in the deck after the two, which scores minus 2. Aces are 1, jacks and queens 10, and every other card its number.",
  },
  {
    question: "How do pairs work in golf?",
    answer:
      "Two cards of the same rank in the same column score 0 for that column, whatever their rank. A pair of twos also scores 0, which is worth less than the two twos apart.",
  },
  {
    question: "Can you swap a face-down card in golf?",
    answer:
      "Yes, without looking at it first. It's turned face up as it goes to the discard pile, and the card you swapped in stays face up.",
  },
  {
    question: "What happens when a player turns their last card?",
    answer:
      "They've gone out. The other player has one more turn, then every card still face down is turned and the hole is scored.",
  },
  {
    question: "How many holes are in a game of golf?",
    answer:
      "Nine. Each hole is scored on its own, the totals carry on, and the lowest total after nine holes wins. A tie plays one more hole at a time until it's settled.",
  },
  {
    question: "What happens if the stock runs out?",
    answer:
      "If the stock is used up before anyone goes out, the hole ends at once and every card is turned and scored.",
  },
];

/* -- Support -------------------------------------------------------------- */
// /support is the Support URL in both stores, so it has to stay reachable and
// answer what the listings can't. Anything factual here must stay consistent
// with /privacy and the game's own behavior.
export const SUPPORT = {
  email: "support@jinxwood.games",
  responseTime: "within a few days",
  refundUrl: "https://reportaproblem.apple.com",
  playRefundUrl: "https://support.google.com/googleplay/answer/2479637",
} as const;

export const SUPPORT_TOPICS: string[] = [
  "Bug report",
  "Online play / Game Center",
  "SharePlay",
  "Google Play / Android",
  "Rules question",
  "Feature request",
  "Accessibility",
  "Something else",
];

export const SUPPORT_FAQS: Faq[] = [
  {
    question: "My online match won't start or won't find an opponent.",
    answer:
      "Online play runs on Apple's Game Center. Open Settings › Game Center and make sure you're signed in and that multiplayer isn't restricted under Screen Time, then try the match again. Quick match needs another player looking at the same time. If nobody turns up, invite a friend instead.",
  },
  {
    question: "SharePlay isn't offered on my FaceTime call.",
    answer:
      "Start the FaceTime call first, then open Golf and start the match. SharePlay appears once the call is already active. Everyone on the call needs the app installed and up to date, on iPhone, iPad, or Mac. SharePlay isn't available on Apple TV.",
  },
  {
    question: "My achievements or leaderboard scores are missing.",
    answer:
      "Achievements and leaderboards live in your Game Center profile, not in the app, and follow the Apple Account you're signed in with. If they look empty on a second device, check that it's signed into the same account.",
  },
  {
    question: "Does my progress carry between devices?",
    answer:
      "Match progress and settings are stored on the device itself. Nothing is collected or synced by the developer. Your Game Center record (wins, streaks, best nine, and paired columns) does follow your Apple Account across devices.",
  },
  {
    question: "The game wouldn't let me put a card back on the discard pile.",
    answer:
      "A card you take from the discard pile has to be swapped into your grid. Only a card drawn from the stock can go straight back. How to Play in the app walks through it, and so do the complete rules here.",
    link: { label: "Read the complete rules", href: "/how-to-play" },
  },
  {
    question: "Can I play on Apple TV with a controller?",
    answer:
      "Yes. The Apple TV version is built for the Siri Remote and game controllers, and controllers also work on iPhone, iPad, and Mac.",
  },
  {
    question: "What happens when my free trial ends?",
    answer:
      "The Daily Deal and the guided first game stay free, every day, for good, and a match you'd already started can always be finished. Single holes and Nine Holes against the computer, and online play, need the one-time unlock. Bought it on another device? Restore Purchases, on the unlock screen and in Settings, brings it back.",
  },
  {
    question: "How do streak freezes work?",
    answer:
      "Every 7 days in a row of the Daily Deal earns a streak freeze, and you can hold two. Miss a day and a freeze covers it the next time you play, so the streak carries on. Miss more days than you have freezes and the streak starts over, but you keep the freezes.",
  },
  {
    question: "How do I turn the daily reminder on or off?",
    answer:
      "In Settings, switch Daily reminder on or off. It comes once a day around the time you usually play and stops by itself if you haven't opened the app for three days. If it won't switch on, notifications for Golf are off in your device's settings. It's a local notification. Nothing is sent anywhere. (Not on Apple TV or Android TV.)",
  },
  {
    question: "How do I get the Heather, Clubhouse, Argyle, and Claret looks?",
    answer:
      "Win. Three wins against Ivy, the Easy computer, earn the Heather card-back color, three against Hazel the Clubhouse table, and three against Jinx the Argyle card back. A gold medal on a Daily Deal earns the Claret card-back color. Tap Your Record on the home screen to see the ladder and how close you are. They can't be bought.",
  },
  {
    question: "Where does the Daily Deal's target come from?",
    answer:
      "Jinx, the Hard computer, plays the day's hole five times from your seat, on your device, and her best score is the target, so everyone gets the same one. Match or beat it for gold; beat Hazel for silver, and finish the hole for bronze.",
  },
  {
    question: "I want a refund, or I was charged incorrectly.",
    answer:
      "Purchases and billing on Apple devices are handled entirely by Apple; the developer never sees a payment. Refunds and receipts go through Apple's own reporting page.",
    link: { label: "reportaproblem.apple.com", href: SUPPORT.refundUrl },
  },
  {
    question: "Can I play online on Android?",
    answer:
      "No. Online matches run on Apple's Game Center and FaceTime, so they're only on Apple devices. Everything else, the Daily Deal included, is the same on Android.",
  },
  {
    question: "Where are my achievements on Android?",
    answer:
      "In Google Play Games. Open Your Record and tap Achievements or Leaderboards. The first time, sign in to Play Games. They follow your Google Account, separately from Game Center on Apple devices.",
  },
  {
    question:
      "I bought the unlock on Android. How do I get it on another device?",
    answer:
      "On another Android device signed into the same Google Account, tap Restore Purchases on the unlock screen or in Settings. Google Play and the App Store sell separately, so an unlock bought on one doesn't carry to the other.",
  },
  {
    question: "I want a refund for a Google Play purchase.",
    answer:
      "Purchases on Android go through Google Play; the developer never sees a payment. Google's refund help explains how to request one.",
    link: { label: "Google Play refunds", href: SUPPORT.playRefundUrl },
  },
];

/* -- Privacy policy and terms --------------------------------------------- */
// The prose is shared by every card-kit game (_components/kit-privacy.tsx and
// kit-terms.tsx); these are the facts it states for this one.
export const PRIVACY: KitPrivacyFacts = {
  updated: "December 13, 2026",
  applePolicyUrl: "https://www.apple.com/legal/privacy/",
  googlePolicyUrl: "https://policies.google.com/privacy",
  contactEmail: "privacy@jinxwood.games",
};

export const TERMS: KitTermsFacts = {
  updated: "December 13, 2026",
  appleEulaUrl:
    "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  googlePlayTermsUrl: "https://play.google.com/about/play-terms/",
  gameNoun: "golf",
  kind: "a two-player card game",
  supportEmail: SUPPORT.email,
  privacyEmail: PRIVACY.contactEmail,
};
