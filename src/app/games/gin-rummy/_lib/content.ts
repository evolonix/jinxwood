// Everything the Gin Rummy pages say, sourced from the game's store listing
// kits (Docs/StoreListing.md and Docs/PlayListing.md in the gin-rummy repo),
// its Game Center copy (Docs/GameCenter-Copy.md), its design plan's rules
// (Docs/GameDesignPlan.md, section 3) and its in-game How to Play
// (MenuView.Rules.cs). The rules prose itself is on how-to-play/page.tsx.
//
// Unlike Pinochle's, this file is not loaded by scripts/build-routes.mjs:
// seo.ts spells its titles out, so this one may import shared helpers.

import type { KitPrivacyFacts } from "../../_components/kit-privacy";
import type { KitTermsFacts } from "../../_components/kit-terms";
import type { KitGame } from "../../_lib/kit-game";
import { kitHeroShot, kitShots, type Scene } from "../../_lib/kit-shots";
import type { Badge, Faq, Platform, Tip } from "../../_lib/types";

/* -- The stores ----------------------------------------------------------- */
// Gin Rummy is in neither store yet, so the pages show "Coming soon" where the
// badges go. When a listing opens, set its `live` (and, for the App Store, the
// numeric id from App Store Connect, App Information, "Apple ID"); the badges,
// the support page's store links and the structured data follow.
export const STORE = {
  live: false,
  /** Not created yet. */
  appId: "",
  slug: "gin-rummy-classic",
  /** The version the pages describe. */
  version: "1.0",
} as const;

export const STORE_URL = `https://apps.apple.com/app/${STORE.slug}/id${STORE.appId}`;

export const PLAY = {
  packageName: "games.jinxwood.ginrummy",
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
// tools/store-shots.zsh), optimized into public/media/gin-rummy/img/shots/ as
// Pinochle's are. They are the bare captures: the composed store panels carry
// headlines, which would double up inside this site's own frame. The scenes
// are the store's, in its order (Docs/StoreListing.md); Google Play's are the
// same minus online play (Docs/PlayListing.md).
const CLASSIC: Scene = {
  key: "classic",
  label: "Classic play",
  alt: "A hand against the computer, with the hand sorted into melds and the deadwood counted",
};
const DAILY: Scene = {
  key: "daily",
  label: "Daily Deal",
  alt: "The home screen with today's Daily Deal and Jinx's best to beat",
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
const TABLES: Scene = {
  key: "tables",
  label: "Table themes",
  alt: "The pause menu with table theme, card back, and game speed choices",
};
const HINTS: Scene = {
  key: "hints",
  label: "Hints",
  alt: "Easy mode with a suggested card glowing",
};

const { shots: SHOTS, devices: DEVICES } = kitShots(
  [CLASSIC, DAILY, TUTORIAL, ONLINE, TABLES, HINTS],
  [CLASSIC, DAILY, TUTORIAL, TABLES, HINTS],
);
export { DEVICES, SHOTS };

/** Beside the rules, and at the end of the full rules: a hint against Ivy. */
export const RULES_SHOT = SHOTS.find((s) => s.file === "mac-hints")!;

/* -- Game Center and Google Play Games ------------------------------------ */
// Card artwork baked by the game's GameCenterArtBaker into Docs/gc-assets/,
// optimized into public/media/gin-rummy/img/gc/*.webp. Names are the game's
// own (Docs/GameCenter-Copy.md).
export const ACHIEVEMENTS: Badge[] = [
  { file: "ach.first_win", name: "Welcome to the Table" },
  { file: "ach.first_gin", name: "Gin!" },
  { file: "ach.first_undercut", name: "Undercut" },
  { file: "ach.shutout", name: "Blitz" },
  { file: "ach.quick_gin", name: "Gin Fizz" },
  { file: "ach.close_call", name: "Cutting It Close" },
  { file: "ach.clean_game", name: "Clean Slate" },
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
  { file: "lb.hand.best", name: "Best Single Hand" },
  { file: "lb.gins.total", name: "Total Gins" },
];

/* -- The home page -------------------------------------------------------- */
const TRUST = [
  "Free to try for 14 days",
  "One purchase, no subscription, no ads",
  "Never played? The first game teaches you",
] as const;

export const GAME: KitGame = {
  app: {
    name: "Gin Rummy: Classic",
    shortName: "Gin Rummy",
    subtitle: "Knock, undercut, or go gin",
    category: "Games · Card & Strategy",
    tagline: "One deck, two players, ten cards each.",
    closer: "See you at 100.",
    version: STORE.version,
  },
  operatingSystems: "iOS, iPadOS, macOS, tvOS, Android, ChromeOS",
  hero: {
    headline: "Gin Rummy, whenever you want a game",
    subhead: `Three computer opponents, a free Daily Deal, and a guided first game that teaches you as you play. On ${PLATFORM_LIST}.`,
    trust: TRUST,
  },
  theme: {
    hero: "from-gin-600 via-gin-800 to-gin-950",
    glow: "text-gin-600/40",
  },
  platforms: PLATFORMS,
  features: {
    heading: "Everything a gin player wants",
    intro:
      "The classic rules, opponents that put up a real fight, and the bookkeeping done for you, so every hand comes down to what to throw and when to knock.",
    items: [
      {
        title: "The classic rules",
        body: "Sets and runs, knocking, laying off, gin, and the undercut, scored the classic way. Want a twist? Oklahoma gin, big gin, 25-point bonuses, and games to 150 or 250 are a switch away.",
        icon: "cards",
      },
      {
        title: "A guided first game",
        body: "New to gin? Play a real hand with a short tip at each step. Your hand always sorts itself into melds and counts your deadwood, and against Ivy, the Easy opponent, a hint, a card tracker, and undo are there when you want them.",
        icon: "book",
      },
      {
        title: "The Daily Deal",
        body: "The same cards for everyone, every day, and free for good. Match or beat Jinx's best on those cards to win gold. Build a streak, with streak freezes for the days life gets in the way.",
        icon: "calendar",
      },
      {
        title: "Three opponents, and a ladder",
        body: "Ivy, Hazel, and Jinx run from a patient teacher who knocks late to a card reader who counts everything you pass. Beat each one three times to earn a new look. After every hand, a coach names your costliest slip.",
        icon: "cpu",
      },
      {
        title: "Online, and on FaceTime",
        body: "Find a quick match or invite a friend through Game Center, or deal in on a FaceTime call with SharePlay on iPhone, iPad, and Mac. (Apple devices only.)",
        icon: "globe",
      },
      {
        title: "Make it yours",
        body: "Eight table themes, card backs in seven patterns and nine colors, three game speeds, and haptics on iPhone and Android phones. Four of those looks can only be won: the Pink Gin color, the Speakeasy table, and the Deco and Juniper card backs.",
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
    heading: "One deck, every screen",
    intro:
      "Classic gin on a clean, minimal deck, on Apple and Android phones, tablets, computers, and TVs.",
    shots: SHOTS,
    devices: DEVICES,
    hero: kitHeroShot(CLASSIC),
    rules: RULES_SHOT,
  },
  faqs: [
    {
      question: "When can I get it?",
      answer:
        "Soon. Gin Rummy is on its way to the App Store and Google Play, and the store badges will appear on this page the day it's available.",
    },
    {
      question: "What does it cost?",
      answer:
        "Nothing to start: every opponent and mode is free for 14 days from the moment you start the trial. After that, one purchase unlocks the full game for good, with no subscription and no ads. The Daily Deal and the guided first game stay free either way. The store shows the price in your currency before you buy.",
    },
    {
      question: "Which gin rummy rules does it use?",
      answer:
        "The classic rules for two: ten cards each, sets and runs, knock with 10 or less in deadwood, lay off after a knock, a bonus for gin and for an undercut, and a game to 100 with a bonus for every hand you win. Play a single hand or the full game. House rules are there when you want them: Oklahoma gin, big gin, 25-point bonuses, and longer games.",
      link: { label: "Read the full rules", href: "/how-to-play" },
    },
    {
      question: "I've never played. Can I learn here?",
      answer:
        "Yes. A guided first game teaches you a real hand, one short tip at a time. Your hand sorts itself into melds and counts your deadwood, Ivy, the Easy opponent, points out a good card when you're stuck, and a coach names your costliest slip after every hand. How to Play shows every meld in real cards.",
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
        "Each suit has its own color, so spades, hearts, clubs, and diamonds never blur together, and your melds and deadwood are always laid out for you. VoiceOver and TalkBack read every card and play. On Apple TV and Android TV, the game is built to be read from the couch and played with a remote or a controller.",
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
      "Gin rummy is a race to meld your hand. Here's the shape of it, from the deal to 100.",
    linkText: "complete gin rummy rules",
    steps: [
      {
        heading: "The cards",
        body: "One 52-card deck. Kings are high and aces low: the ace runs with the two, never with the king. For deadwood, face cards count 10, aces 1, and every other card its number.",
      },
      {
        heading: "The deal",
        body: "Ten cards each. The next card is turned up to start the discard pile, and the rest is the stock. The non-dealer may take that upcard or pass, then the dealer gets the same choice.",
      },
      {
        heading: "A turn",
        body: "Draw the top card of the stock or of the discard pile, then discard one. A card you just took from the pile can't go straight back.",
      },
      {
        heading: "Melds and deadwood",
        body: "A meld is three or four of a kind, or three or more in a row in one suit. Cards in melds don't count against you. Whatever is left over is your deadwood.",
      },
      {
        heading: "Knocking",
        body: "With 10 or less in deadwood, you may knock and end the hand. Your opponent lays off any cards that fit your melds, then both deadwood totals are counted. No deadwood at all is gin.",
      },
      {
        heading: "The game",
        body: "Play a single hand, or play hands until someone reaches 100. Then add 100 for winning the game, 20 for every hand each player won, and another 100 if the loser won no hands.",
      },
    ],
    table: {
      title: "Scoring",
      rows: [
        { name: "Knock", detail: "less deadwood", points: "the difference" },
        {
          name: "Undercut",
          detail: "the same or less after a knock",
          points: "difference + 10",
        },
        { name: "Gin", detail: "no deadwood at all", points: "20 + deadwood" },
        { name: "Game", detail: "first to 100", points: "100" },
        { name: "Each hand won", detail: "at the end", points: "20" },
        { name: "Shutout", detail: "the loser won no hands", points: "100" },
      ],
    },
    note: "Follows the classic gin rummy rules, with the gaps filled by common convention.",
  },
  achievements: {
    heading: "Achievements to chase",
    intro:
      "Sixteen on Game Center, fourteen on Google Play Games. Wins, streaks, gins, and undercuts earn them, and five leaderboards on each rank you against other players.",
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
  { term: "Dealt", value: "10 cards each; the next card turned up" },
  { term: "Knock with", value: "10 or less in deadwood" },
  { term: "Game", value: "First to 100, or a single hand" },
  { term: "A hand takes", value: "About three minutes" },
];

/** What each card counts as deadwood. */
export const CARD_VALUES: readonly (readonly [string, string, string])[] = [
  ["King, queen, jack", "face cards", "10"],
  ["10 down to 2", "their number", "10 to 2"],
  ["Ace", "always low", "1"],
];

/** What a hand scores, and the bonuses at the end of a game. */
export const HAND_SCORES: readonly (readonly [string, string, string])[] = [
  ["Knock", "the knocker has less deadwood", "the difference, to the knocker"],
  [
    "Undercut",
    "the other player has the same or less",
    "the difference + 10, to them",
  ],
  ["Gin", "no deadwood at all", "20 + the other's deadwood"],
];

export const GAME_BONUSES: readonly (readonly [string, string, string])[] = [
  ["Winning the game", "the first to reach 100", "100"],
  ["Each hand won", "for each player, every hand they won", "20"],
  ["Shutout", "the loser won no hands", "100 more"],
];

export const RULES_TIPS: Tip[] = [
  {
    heading: "Knock early",
    body: "A knock with 7 now usually beats a gin you might make later. Every turn you wait is a turn for your opponent to cut their deadwood under yours.",
  },
  {
    heading: "Shed high cards first",
    body: "Kings and queens that aren't in a meld cost 10 each if your opponent knocks. Throw them early, before they can catch you holding them.",
  },
  {
    heading: "Watch what they take",
    body: "A card your opponent takes from the pile tells you what they're building. Don't throw the cards that would finish it.",
  },
  {
    heading: "Mind the undercut",
    body: "Knocking with a high count against a careful opponent is risky: if they can lay off and finish with the same or less, the hand and the bonus are theirs.",
  },
];

export const RULES_FAQS: Faq[] = [
  {
    question: "How many cards do you deal in gin rummy?",
    answer:
      "Ten cards each, from one 52-card deck. The next card is turned face up to start the discard pile, and the rest of the deck is the stock you draw from.",
  },
  {
    question: "What is deadwood in gin rummy?",
    answer:
      "Deadwood is every card in your hand that isn't part of a meld. Face cards count 10, aces 1, and the rest their number. You can knock once your deadwood is 10 or less.",
  },
  {
    question: "Is the ace high or low in gin rummy?",
    answer:
      "Low. The ace counts 1 and runs with the two (A, 2, 3 is a run), never with the king, so Q, K, A is not a run.",
  },
  {
    question: "What is an undercut?",
    answer:
      "When a player knocks and the other player's deadwood, after laying off, is the same or less, that's an undercut. The other player scores the difference plus a 10-point bonus.",
  },
  {
    question: "Can you lay off on gin?",
    answer:
      "No. When a player goes gin, with every card in a meld, the other player may not lay off any cards. Gin scores 20 plus the other player's deadwood.",
  },
  {
    question: "How many points do you need to win gin rummy?",
    answer:
      "The standard game is to 100. The winner then adds 100 for the game, and each player adds 20 for every hand they won, plus 100 more if the loser won no hands.",
  },
  {
    question: "What happens if the stock runs out?",
    answer:
      "If only two cards are left in the stock after a discard and nobody has knocked, the hand is a draw. Nobody scores, and the same dealer deals again.",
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
      "Start the FaceTime call first, then open Gin Rummy and start the match. SharePlay appears once the call is already active. Everyone on the call needs the app installed and up to date, on iPhone, iPad, or Mac. SharePlay isn't available on Apple TV.",
  },
  {
    question: "My achievements or leaderboard scores are missing.",
    answer:
      "Achievements and leaderboards live in your Game Center profile, not in the app, and follow the Apple Account you're signed in with. If they look empty on a second device, check that it's signed into the same account.",
  },
  {
    question: "Does my progress carry between devices?",
    answer:
      "Match progress and settings are stored on the device itself. Nothing is collected or synced by the developer. Your Game Center record (wins, streaks, best hand, and gins) does follow your Apple Account across devices.",
  },
  {
    question: "The game wouldn't let me discard a card, or knock.",
    answer:
      "A card you just took from the discard pile can't go straight back, so it's dimmed. The Knock button shows only when some discard would leave 10 or less in deadwood (Gin! when it would leave none): tap it, then the card to knock with. How to Play in the app walks through it, and so do the complete rules here.",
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
      "The Daily Deal and the guided first game stay free, every day, for good, and a match you'd already started can always be finished. Single hands and games to 100 against the computer, and online play, need the one-time unlock. Bought it on another device? Restore Purchases, on the unlock screen and in Settings, brings it back.",
  },
  {
    question: "How do streak freezes work?",
    answer:
      "Every 7 days in a row of the Daily Deal earns a streak freeze, and you can hold two. Miss a day and a freeze covers it the next time you play, so the streak carries on. Miss more days than you have freezes and the streak starts over, but you keep the freezes.",
  },
  {
    question: "How do I turn the daily reminder on or off?",
    answer:
      "In Settings, switch Daily reminder on or off. It comes once a day around the time you usually play and stops by itself if you haven't opened the app for three days. If it won't switch on, notifications for Gin Rummy are off in your device's settings. It's a local notification. Nothing is sent anywhere. (Not on Apple TV or Android TV.)",
  },
  {
    question: "How do I get the Pink Gin, Speakeasy, Deco, and Juniper looks?",
    answer:
      "Win. Three wins against Ivy, the Easy computer, earn the Pink Gin card-back color, three against Hazel the Speakeasy table, and three against Jinx the Deco card back. A gold medal on a Daily Deal earns the Juniper card back. Tap Your Record on the home screen to see the ladder and how close you are. They can't be bought.",
  },
  {
    question: "Where does the Daily Deal's target come from?",
    answer:
      "Jinx, the Hard computer, plays the day's hand five times from your seat, on your device, and the best she wins by is the target, so everyone gets the same one. Match or beat it for gold; win the hand for silver, and finish it for bronze.",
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
  updated: "December 14, 2026",
  applePolicyUrl: "https://www.apple.com/legal/privacy/",
  googlePolicyUrl: "https://policies.google.com/privacy",
  contactEmail: "privacy@jinxwood.games",
};

export const TERMS: KitTermsFacts = {
  updated: "December 9, 2026",
  appleEulaUrl:
    "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  googlePlayTermsUrl: "https://play.google.com/about/play-terms/",
  gameNoun: "gin rummy",
  kind: "a two-player card game",
  supportEmail: SUPPORT.email,
  privacyEmail: PRIVACY.contactEmail,
};
