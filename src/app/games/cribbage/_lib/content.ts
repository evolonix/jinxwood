// Everything the Cribbage pages say, sourced from the game's store listing
// kits (Docs/StoreListing.md and Docs/PlayListing.md in the cribbage repo),
// its Game Center copy (Docs/GameCenter-Copy.md), its design plan's rules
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
// Cribbage is in neither store yet, so the pages show "Coming soon" where the
// badges go. When a listing opens, set its `live`; the badges, the support
// page's store links and the structured data follow. The App Store record
// exists (App Store Connect, App Information, "Apple ID").
export const STORE = {
  live: false,
  appId: "6845086465",
  slug: "cribbage-two-handed",
  /** The version the pages describe. */
  version: "1.0",
} as const;

export const STORE_URL = `https://apps.apple.com/app/${STORE.slug}/id${STORE.appId}`;

export const PLAY = {
  packageName: "games.jinxwood.cribbage",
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
// tools/store-shots.zsh), optimized into public/media/cribbage/img/shots/. The
// scenes are the store's, in its order (Docs/StoreListing.md), leaving out the
// rules, stats and rewards panels; Google Play's are the same minus online
// play (Docs/PlayListing.md).
const CLASSIC: Scene = {
  key: "classic",
  label: "Classic play",
  alt: "A hand against the computer, with the pegboard and the running count of the play",
};
const DAILY: Scene = {
  key: "daily",
  label: "Daily Deal",
  alt: "The home screen with today's Daily Deal and Jinx's margin to beat",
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
const COUNT: Scene = {
  key: "count",
  label: "The count",
  alt: "A hand counted with the starter, each fifteen, pair, and run scored in turn",
};
const TABLES: Scene = {
  key: "tables",
  label: "Table themes",
  alt: "The pause menu with table theme, card back, and game speed choices",
};

const { shots: SHOTS, devices: DEVICES } = kitShots(
  [CLASSIC, DAILY, TUTORIAL, ONLINE, COUNT, TABLES],
  [CLASSIC, DAILY, TUTORIAL, COUNT, TABLES],
);
export { DEVICES, SHOTS };

/** Beside the rules, and at the end of the full rules: a hand being counted. */
export const RULES_SHOT = SHOTS.find((s) => s.file === "mac-count")!;

/* -- Game Center and Google Play Games ------------------------------------ */
// Card artwork baked by the game's GameCenterArtBaker into Docs/gc-assets/,
// optimized into public/media/cribbage/img/gc/*.webp. Names are the game's own
// (Docs/GameCenter-Copy.md). Perfect 29 is hidden in the game until earned,
// but listed here as Gin Rummy lists its own hidden one.
export const ACHIEVEMENTS: Badge[] = [
  { file: "ach.first_win", name: "Welcome to the Table" },
  { file: "ach.skunk", name: "First Skunk" },
  { file: "ach.hand_20", name: "Twenty in Hand" },
  { file: "ach.hand_24", name: "Twenty-Four" },
  { file: "ach.perfect_29", name: "Perfect 29" },
  { file: "ach.peg_out_play", name: "Pegged Out" },
  { file: "ach.comeback_20", name: "Down but Not Out" },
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
  { file: "lb.skunks.total", name: "Skunks Given" },
  { file: "lb.margin.best", name: "Biggest Winning Margin" },
];

/* -- The home page -------------------------------------------------------- */
const TRUST = [
  "Free to try for 14 days",
  "One purchase, no subscription, no ads",
  "Never played? The first game teaches you",
] as const;

export const GAME: KitGame = {
  app: {
    name: "Cribbage: Two-Handed",
    shortName: "Cribbage",
    subtitle: "Fifteen two, fifteen four",
    category: "Games · Card & Board",
    tagline: "Two players, one board, 121 holes.",
    closer: "Mind the skunk line.",
    version: STORE.version,
  },
  operatingSystems: "iOS, iPadOS, macOS, tvOS, Android, ChromeOS",
  hero: {
    headline: "Cribbage on a real pegboard",
    subhead: `Three computer opponents, a free Daily Deal, and a guided first game that teaches you as you play. On ${PLATFORM_LIST}.`,
    trust: TRUST,
  },
  theme: {
    hero: "from-cribbage-600 via-cribbage-800 to-cribbage-950",
    glow: "text-cribbage-600/40",
  },
  platforms: PLATFORMS,
  features: {
    heading: "Everything a cribbage player wants",
    intro:
      "The classic rules, opponents that count every point, and a real pegboard that keeps the score, so every hand comes down to what to throw in the crib and when to play your five.",
    items: [
      {
        title: "The classic rules",
        body: "The crib, his heels, pegging to 31 with the Go, flushes, his nobs, and skunks, scored the classic way. Want a twist? Count your own hands and crib, play muggins for the points you miss, or race to 61 in the Short Game.",
        icon: "cards",
      },
      {
        title: "A guided first game",
        body: "New to cribbage? Play a real short game with a short tip the first time each thing comes up. Every hand and crib is counted and pegged for you, cards that won't fit under 31 are dimmed, and against Ivy, the Easy opponent, the average worth of each keep, a suggested play, and undo are there when you want them.",
        icon: "book",
      },
      {
        title: "The Daily Deal",
        body: "Two hands a day, one as dealer and one not, the same cards for everyone, and free for good. Match or beat Jinx's margin on those cards to win gold. Build a streak, with streak freezes for the days life gets in the way.",
        icon: "calendar",
      },
      {
        title: "Three opponents, and a ladder",
        body: "Ivy, Hazel, and Jinx run from a friendly player who forgets whose crib it is to a card counter who knows the odds on every cut. Beat each one three times to earn a new look. After every hand, a coach names your costliest slip.",
        icon: "cpu",
      },
      {
        title: "Online, and on FaceTime",
        body: "Find a quick match or invite a friend through Game Center, or deal in on a FaceTime call with SharePlay on iPhone, iPad, and Mac. (Apple devices only.)",
        icon: "globe",
      },
      {
        title: "Make it yours",
        body: "Eight table themes, card backs in six patterns and ten colors, three game speeds, and haptics on iPhone and Android phones. Four of those looks can only be won: the Maple and Ebony colors, the Hearth table, and the Pegboard card back.",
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
    heading: "One board, every screen",
    intro:
      "Classic cribbage on a clean, minimal deck and a real pegboard, on Apple and Android phones, tablets, computers, and TVs.",
    shots: SHOTS,
    devices: DEVICES,
    hero: kitHeroShot(CLASSIC),
    rules: RULES_SHOT,
  },
  faqs: [
    {
      question: "When can I get it?",
      answer:
        "Soon. Cribbage is on its way to the App Store and Google Play, and the store badges will appear on this page the day it's available.",
    },
    {
      question: "What does it cost?",
      answer:
        "Nothing to start: every opponent and mode is free for 14 days from the moment you start the trial. After that, one purchase unlocks the full game for good, with no subscription and no ads. The Daily Deal and the guided first game stay free either way. The store shows the price in your currency before you buy.",
    },
    {
      question: "Which cribbage rules does it use?",
      answer:
        "The classic rules for two: six cards each, two to the crib, his heels for the dealer, pegging to 31 with the Go, the show counted non-dealer first, flushes and his nobs, and a game to 121 that ends the moment someone gets there, with skunks marked. House rules are there when you want them: count your own, muggins, and the Short Game to 61.",
      link: { label: "Read the full rules", href: "/how-to-play" },
    },
    {
      question: "I've never played. Can I learn here?",
      answer:
        "Yes. A guided first game teaches you a real short game, one short tip at a time, the first time each thing comes up: the crib, the cut, a fifteen, a pair, a run, the Go, 31, and the count. Every hand is counted for you, Ivy, the Easy opponent, shows the average worth of each keep, and a coach names your costliest slip after every hand. How to Play shows every score in real cards.",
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
        "Each suit has its own color, so spades, hearts, clubs, and diamonds never blur together, and the running count and the pegboard are always in view. VoiceOver and TalkBack read every card, play, and count. On Apple TV and Android TV, the game is built to be read from the couch and played with a remote or a controller.",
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
      "Cribbage is a race around the board to 121. Here's the shape of it, from the deal to the last hole.",
    linkText: "complete cribbage rules",
    steps: [
      {
        heading: "The cards",
        body: "One 52-card deck. Aces are low and count 1. Tens, jacks, queens, and kings count 10, and every other card its number.",
      },
      {
        heading: "The deal and the crib",
        body: "Six cards each. Each player lays two face down in the crib, a third hand that belongs to the dealer. The four you keep are your hand.",
      },
      {
        heading: "The starter",
        body: "The non-dealer cuts and the dealer turns the top card: the starter. If it's a jack, that's his heels, 2 for the dealer.",
      },
      {
        heading: "The play",
        body: "Lay cards in turn, saying the running total, which may never pass 31. Peg for fifteens, pairs, runs, 31, and the Go.",
      },
      {
        heading: "The show",
        body: "Each hand is counted with the starter, non-dealer first, then the dealer's hand, then the crib for the dealer.",
      },
      {
        heading: "The game",
        body: "The first to 121 wins, the moment they get there, even in the middle of a hand. Win before the other player reaches 91 and it's a skunk.",
      },
    ],
    table: {
      title: "Scoring",
      rows: [
        { name: "Fifteen", detail: "cards adding to 15", points: "2" },
        { name: "Pair", detail: "two of a rank", points: "2" },
        {
          name: "Run",
          detail: "three or more in sequence",
          points: "1 a card",
        },
        { name: "Flush", detail: "four in the hand of one suit", points: "4" },
        { name: "His nobs", detail: "jack of the starter's suit", points: "1" },
        {
          name: "Go, or 31",
          detail: "the last card of the play",
          points: "1, or 2",
        },
      ],
    },
    note: "Follows the classic cribbage rules, with the gaps filled by common convention.",
  },
  achievements: {
    heading: "Achievements to chase",
    intro:
      "Sixteen on Game Center, fourteen on Google Play Games. Wins, streaks, big hands, and skunks earn them, and five leaderboards on each rank you against other players.",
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
  { term: "Dealt", value: "6 cards each; 2 from each to the crib" },
  { term: "Game", value: "121, or 61 for a Short Game" },
  { term: "Skunk", value: "Win before the other player reaches 91" },
  { term: "A game takes", value: "15 to 20 minutes" },
];

/** What each card counts toward fifteens and the running total. */
export const CARD_VALUES: readonly (readonly [string, string, string])[] = [
  ["King, queen, jack", "face cards", "10"],
  ["10 down to 2", "their number", "10 to 2"],
  ["Ace", "always low", "1"],
];

/** What scores during the play. */
export const PLAY_SCORES: readonly (readonly [string, string, string])[] = [
  ["Fifteen", "the count reaches 15", "2"],
  ["Pair", "a card of the last card's rank", "2"],
  ["Three of a kind", "three of a rank in a row", "6"],
  ["Four of a kind", "four of a rank in a row", "12"],
  ["Run", "three or more in sequence at the end, in any order", "1 a card"],
  ["Go", "the last card before no one can play", "1"],
  ["Thirty-one", "the count reaches exactly 31", "2"],
];

/** What scores in the show, each hand of four counted with the starter. */
export const SHOW_SCORES: readonly (readonly [string, string, string])[] = [
  ["Fifteen", "every set of cards that adds to 15", "2"],
  ["Pair", "every two cards of one rank", "2"],
  ["Run", "three or more in sequence", "1 a card"],
  ["Flush", "four in the hand of one suit; 5 with the starter", "4 or 5"],
  ["His nobs", "the jack of the starter's suit", "1"],
];

export const RULES_TIPS: Tip[] = [
  {
    heading: "Mind whose crib it is",
    body: "In your own crib, throw cards that score together: a 5, a pair, two that make fifteen. In the other player's crib, throw cards far apart, and never a 5 if you can help it.",
  },
  {
    heading: "Don't lead a five",
    body: "Any 10 card answers a 5 with fifteen for 2. Lead a four or lower: nothing makes fifteen with it.",
  },
  {
    heading: "Keep low cards for the Go",
    body: "An ace or a two near the end of the play can slip in under 31 when the other player can't, for the Go or for 31 itself.",
  },
  {
    heading: "Play the board",
    body: "Near the end, count where you'll be after the show. Ahead, play safe and keep them from pegging. Behind, take your chances in the play.",
  },
];

export const RULES_FAQS: Faq[] = [
  {
    question: "How many cards do you deal in two-player cribbage?",
    answer:
      "Six cards each, from one 52-card deck. Each player lays two of them face down in the crib, which belongs to the dealer, and keeps four as their hand.",
  },
  {
    question: "What is his heels?",
    answer:
      "If the starter, the card turned after the cut, is a jack, the dealer pegs 2 at once. It's called his heels.",
  },
  {
    question: "What is his nobs?",
    answer:
      "In the show, holding the jack of the same suit as the starter scores 1. It counts in the crib too.",
  },
  {
    question: "How does the Go work in cribbage?",
    answer:
      "If you have no card that keeps the count at 31 or under, you say Go. The other player plays on as far as they can, and whoever lays the last card pegs 1, or 2 for exactly 31. Then the count starts again from zero.",
  },
  {
    question: "Does a four-card flush count in the crib?",
    answer:
      "No. The crib scores a flush only when all four of its cards and the starter share a suit, for 5. In a hand, four of one suit score 4, and 5 with the starter.",
  },
  {
    question: "What is the best possible cribbage hand?",
    answer:
      "29: three fives and the jack of the starter's suit, with the fourth five turned as the starter. Fifteens, a four-of-a-kind, and his nobs add up to 29.",
  },
  {
    question: "What is a skunk in cribbage?",
    answer:
      "Winning before the other player reaches 91. Winning before they reach 61 is a double skunk. In a Short Game to 61, winning before they reach 31 is a skunk.",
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
      "Start the FaceTime call first, then open Cribbage and start the match. SharePlay appears once the call is already active. Everyone on the call needs the app installed and up to date, on iPhone, iPad, or Mac. SharePlay isn't available on Apple TV.",
  },
  {
    question: "My achievements or leaderboard scores are missing.",
    answer:
      "Achievements and leaderboards live in your Game Center profile, not in the app, and follow the Apple Account you're signed in with. If they look empty on a second device, check that it's signed into the same account.",
  },
  {
    question: "Does my progress carry between devices?",
    answer:
      "Match progress and settings are stored on the device itself. Nothing is collected or synced by the developer. Your Game Center record (wins, streaks, skunks given, and your biggest winning margin) does follow your Apple Account across devices.",
  },
  {
    question: "The game wouldn't let me say Go, or play a card.",
    answer:
      "A card that would take the count past 31 can't be played, so it's dimmed. Go is offered only when none of your cards fits, so there's no false Go to make. How to Play in the app walks through the play, and so do the complete rules here.",
    link: { label: "Read the complete rules", href: "/how-to-play" },
  },
  {
    question: "The count missed some points, or gave them away.",
    answer:
      "The game counts every hand and crib for you unless the Count your own house rule is on. With it, you total your own hand and crib and peg what you count, and the scorecard after the hand shows what each hand was really worth. With Muggins on as well, the points you miss go to the other player.",
  },
  {
    question: "Can I play on Apple TV with a controller?",
    answer:
      "Yes. The Apple TV version is built for the Siri Remote and game controllers, and controllers also work on iPhone, iPad, and Mac.",
  },
  {
    question: "What happens when my free trial ends?",
    answer:
      "The Daily Deal and the guided first game stay free, every day, for good, and a match you'd already started can always be finished. Games to 121 and Short Games against the computer, and online play, need the one-time unlock. Bought it on another device? Restore Purchases, on the unlock screen and in Settings, brings it back.",
  },
  {
    question: "How do streak freezes work?",
    answer:
      "Every 7 days in a row of the Daily Deal earns a streak freeze, and you can hold two. Miss a day and a freeze covers it the next time you play, so the streak carries on. Miss more days than you have freezes and the streak starts over, but you keep the freezes.",
  },
  {
    question: "How do I turn the daily reminder on or off?",
    answer:
      "In Settings, switch Daily reminder on or off. It comes once a day around the time you usually play and stops by itself if you haven't opened the app for three days. If it won't switch on, notifications for Cribbage are off in your device's settings. It's a local notification. Nothing is sent anywhere. (Not on Apple TV or Android TV.)",
  },
  {
    question: "How do I get the Maple, Hearth, Pegboard, and Ebony looks?",
    answer:
      "Win. Three wins against Ivy, the Easy computer, earn the Maple card-back color, three against Hazel the Hearth table, and three against Jinx the Pegboard card back. A gold medal on a Daily Deal earns the Ebony card-back color. Tap Your Record on the home screen to see the ladder and how close you are. They can't be bought.",
  },
  {
    question: "Where does the Daily Deal's target come from?",
    answer:
      "Jinx, the Hard computer, plays the day's two hands five times from your seat, on your device, and the best she wins by is the target, so everyone gets the same one. Your score is the points you peg over both hands, less Hazel's. A win that matches or beats the target is gold; any other win over Hazel is silver, and finishing is bronze.",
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
  updated: "December 15, 2026",
  applePolicyUrl: "https://www.apple.com/legal/privacy/",
  googlePolicyUrl: "https://policies.google.com/privacy",
  contactEmail: "privacy@jinxwood.games",
};

export const TERMS: KitTermsFacts = {
  updated: "December 13, 2026",
  appleEulaUrl:
    "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  googlePlayTermsUrl: "https://play.google.com/about/play-terms/",
  gameNoun: "cribbage",
  kind: "a two-player card game",
  supportEmail: SUPPORT.email,
  privacyEmail: PRIVACY.contactEmail,
};
