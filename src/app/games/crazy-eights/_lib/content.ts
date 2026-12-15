// Everything the Crazy Eights pages say, sourced from the game's store listing
// kits (Docs/StoreListing.md and Docs/PlayListing.md in the crazy-eights repo,
// with the screenshot headlines Jason approved on 2026-12-09), its Game Center
// copy (Docs/GameCenter-Copy.md), its design plan's rules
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
// Crazy Eights is in neither store yet, so the pages show "Coming soon" where
// the badges go. When a listing opens, set its `live` (and, for the App Store,
// the numeric id from App Store Connect, App Information, "Apple ID"); the
// badges, the support page's store links and the structured data follow.
export const STORE = {
  live: false,
  /** Not created yet. */
  appId: "",
  slug: "crazy-eights-classic",
  /** The version the pages describe. */
  version: "1.0",
} as const;

export const STORE_URL = `https://apps.apple.com/app/${STORE.slug}/id${STORE.appId}`;

export const PLAY = {
  packageName: "games.jinxwood.crazyeights",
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
// tools/store-shots.zsh), optimized into public/media/crazy-eights/img/shots/
// as Pinochle's are. They are the bare captures: the composed store panels
// carry headlines, which would double up inside this site's own frame. The
// scenes are the App Store's, in its order (Docs/StoreListing.md), and Google
// Play's five (tools/store-scenes.zsh).
const CLASSIC: Scene = {
  key: "classic",
  label: "Classic play",
  alt: "A hand against the computer, with the cards that don't fit dimmed",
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
const PICKER: Scene = {
  key: "picker",
  label: "Eights are wild",
  alt: "An eight just played, with the four suits to call the next one",
};
const SUMMARY: Scene = {
  key: "summary",
  label: "Every hand scored",
  alt: "The hand summary, counting the cards the opponent was left holding",
};
const STATS: Scene = {
  key: "stats",
  label: "Stats and the ladder",
  alt: "The stats page, with the record against each computer and the ladder of looks to earn",
};
const REWARDS: Scene = {
  key: "rewards",
  label: "Looks you earn",
  alt: "The card backs and tables won by beating the computers",
};

const { shots: SHOTS, devices: DEVICES } = kitShots(
  [CLASSIC, DAILY, TUTORIAL, ONLINE, TABLES, PICKER, SUMMARY, STATS, REWARDS],
  [CLASSIC, DAILY, TUTORIAL, TABLES, PICKER],
);
export { DEVICES, SHOTS };

/** Beside the rules, and at the end of the full rules: an eight called. */
export const RULES_SHOT = SHOTS.find((s) => s.file === "mac-picker")!;

/* -- Game Center and Google Play Games ------------------------------------ */
// Card artwork baked by the game's GameCenterArtBaker into Docs/gc-assets/,
// optimized into public/media/crazy-eights/img/gc/*.webp. Names are the
// game's own (Docs/GameCenter-Copy.md).
export const ACHIEVEMENTS: Badge[] = [
  { file: "ach.first_win", name: "Welcome to the Table" },
  { file: "ach.no_draw", name: "No Draw Needed" },
  { file: "ach.out_on_eight", name: "Crazy Finish" },
  { file: "ach.caught_eight", name: "Caught Holding" },
  { file: "ach.one_hand_game", name: "One and Done" },
  { file: "ach.big_hand", name: "The Long Way Around" },
  { file: "ach.shutout", name: "Left on Zero" },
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
  { file: "lb.eights.total", name: "Eights Played" },
];

/* -- The home page -------------------------------------------------------- */
const TRUST = [
  "Free to try for 14 days",
  "One purchase, no subscription, no ads",
  "Never played? The first game teaches you",
] as const;

export const GAME: KitGame = {
  app: {
    name: "Crazy Eights: Classic",
    shortName: "Crazy Eights",
    subtitle: "Match it, or play an eight",
    category: "Games · Card & Family",
    tagline: "One deck, two players, four wild eights.",
    closer: "See you at 100.",
    version: STORE.version,
  },
  operatingSystems: "iOS, iPadOS, macOS, tvOS, Android, ChromeOS",
  hero: {
    headline: "Crazy Eights, whenever you want a game",
    subhead: `Three computer opponents, a free Daily Deal, and a guided first game that teaches you as you play. On ${PLATFORM_LIST}.`,
    trust: TRUST,
  },
  theme: {
    hero: "from-eights-600 via-eights-800 to-eights-950",
    glow: "text-eights-600/50",
  },
  platforms: PLATFORMS,
  features: {
    heading: "Everything a Crazy Eights player wants",
    intro:
      "The game everyone already knows, with more to it than it looks: opponents that read what you draw, and a table that always shows you what fits.",
    items: [
      {
        title: "The classic rules",
        body: "Match the top card by suit or rank, play an eight to name the suit, and go out first. Want a twist? Seven-card hands, draw one, draw twos, queens skip, draw by choice, and games to 150 or 250 are a switch away.",
        icon: "cards",
      },
      {
        title: "A guided first game",
        body: "New to Crazy Eights? Play a real hand with a short tip at each step. Cards that don't fit are always dimmed and the suit in play is always marked, and against Ivy, the Easy opponent, a suggested card, a tracker, and undo are there when you want them.",
        icon: "book",
      },
      {
        title: "The Daily Deal",
        body: "The same cards for everyone, every day, and free for good. Match or beat Jinx's best on those cards to win gold. Build a streak, with streak freezes for the days life gets in the way.",
        icon: "calendar",
      },
      {
        title: "Three opponents, and a ladder",
        body: "Ivy, Hazel, and Jinx run from a carefree player who spends her eights early to a card counter who knows what you can't follow. Beat each one three times to earn a new look. After every hand, a coach names your costliest slip.",
        icon: "cpu",
      },
      {
        title: "Online, and on FaceTime",
        body: "Find a quick match or invite a friend through Game Center, or deal a hand on a FaceTime call with SharePlay on iPhone, iPad, and Mac. (Apple devices only.)",
        icon: "globe",
      },
      {
        title: "Make it yours",
        body: "Nine table themes, card backs in six patterns and ten colors, three game speeds, and haptics on iPhone and Android phones. Four of those looks can only be won: the Four-Leaf and Gilt colors, the Hazelwood table, and the Eights card back.",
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
      "The four-color deck, where suit is the thing to read, on Apple and Android phones, tablets, computers, and TVs.",
    shots: SHOTS,
    devices: DEVICES,
    hero: kitHeroShot(CLASSIC),
    rules: RULES_SHOT,
  },
  faqs: [
    {
      question: "When can I get it?",
      answer:
        "Soon. Crazy Eights is on its way to the App Store and Google Play, and the store badges will appear on this page the day it's available.",
    },
    {
      question: "What does it cost?",
      answer:
        "Nothing to start: every opponent and mode is free for 14 days from the moment you start the trial. After that, one purchase unlocks the full game for good, with no subscription and no ads. The Daily Deal and the guided first game stay free either way. The store shows the price in your currency before you buy.",
    },
    {
      question: "Which Crazy Eights rules does it use?",
      answer:
        "The classic rules for two: five cards each, match the top card by suit or rank, eights are wild, and the first player out scores the cards left in the other hand, 50 for each eight. Play a single hand or a game to 100. House rules are there when you want them: seven-card hands, draw one, draw twos, queens skip, draw by choice, and longer games.",
      link: { label: "Read the full rules", href: "/how-to-play" },
    },
    {
      question: "I've never played. Can I learn here?",
      answer:
        "Yes. A guided first game teaches you a real hand, one short tip at a time. Cards that don't fit are always dimmed, Ivy, the Easy opponent, points out a good card when you're stuck, and a coach names your costliest slip after every hand. How to Play shows every rule in real cards.",
    },
    {
      question: "Can I play with family and friends?",
      answer:
        "Yes, on Apple devices. Play online through Game Center with a quick match or an invite, or deal a hand on a FaceTime call with SharePlay on iPhone, iPad, and Mac. Online play is part of the one-time unlock once the trial ends. It isn't on Android.",
    },
    {
      question: "Does it work offline?",
      answer:
        "Yes. Playing the computer needs no connection and no account. You need the internet only to start the trial, buy the unlock, or play online.",
    },
    {
      question: "Is it easy to see and use?",
      answer:
        "Each suit has its own color, so spades, hearts, clubs, and diamonds never blur together, and after an eight a marker beside the pile shows the suit in play. VoiceOver and TalkBack read every card and play. On Apple TV and Android TV, the game is built to be read from the couch and played with a remote or a controller.",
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
      "Crazy Eights is a race to empty your hand. Here's the shape of it, from the deal to 100.",
    linkText: "complete Crazy Eights rules",
    steps: [
      {
        heading: "The cards",
        body: "One 52-card deck, no jokers. A card fits when it matches the top card of the pile in suit or in rank.",
      },
      {
        heading: "The deal",
        body: "Five cards each. The rest is the stock, and its top card is turned up to start the pile. The player who didn't deal goes first.",
      },
      {
        heading: "A turn",
        body: "Put down one card that fits. On the seven of hearts, any heart or any seven will do.",
      },
      {
        heading: "Eights are wild",
        body: "An eight goes on anything. Then you name the suit to follow, and the next player must play that suit or another eight.",
      },
      {
        heading: "Nothing fits",
        body: "Draw from the stock, one card at a time, until a card fits, and play it. Once the stock is gone and nothing fits, you pass.",
      },
      {
        heading: "Going out",
        body: "Play your last card to win the hand and score the cards left in your opponent's hand. Play a single hand, or play on until someone reaches 100.",
      },
    ],
    table: {
      title: "Cards left in hand",
      rows: [
        { name: "Eight", detail: "the wild card", points: "50" },
        { name: "K, Q, J, 10", detail: "each", points: "10" },
        { name: "Ace", detail: "each", points: "1" },
        { name: "2 to 7, and 9", detail: "the number", points: "2 to 9" },
      ],
    },
    note: "Follows the classic Crazy Eights rules, with the gaps filled by common convention.",
  },
  achievements: {
    heading: "Achievements to chase",
    intro:
      "Sixteen on Game Center, fourteen on Google Play Games. Wins, streaks, and crazy finishes earn them, and five leaderboards on each rank you against other players.",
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
  { term: "Dealt", value: "5 cards each; the next card turned up" },
  { term: "Wild cards", value: "The four eights" },
  { term: "Game", value: "First to 100, or a single hand" },
  { term: "A hand takes", value: "About two minutes" },
];

/** What the cards left in a hand score for the player who went out. */
export const CARD_VALUES: readonly (readonly [string, string, string])[] = [
  ["Eight", "each one caught in hand", "50"],
  ["King, queen, jack, ten", "each", "10"],
  ["Ace", "each", "1"],
  ["2 to 7, and 9", "the number on the card", "2 to 9"],
];

export const RULES_TIPS: Tip[] = [
  {
    heading: "Hold your eights",
    body: "An eight is the one card that always fits, and it's worth 50 to whoever catches you with it. Play it when nothing else does, or to go out.",
  },
  {
    heading: "Name the suit they drew on",
    body: "A player who draws had nothing of the suit on top, nothing of its rank, and no eight. The suit they just drew on is a good one to name.",
  },
  {
    heading: "Shed high cards when they're close",
    body: "When your opponent is down to a card or two, the tens and face cards in your hand are 10 points each to them. Get rid of them first.",
  },
  {
    heading: "Count what's gone",
    body: "Late in a hand, with the stock thin, the cards already played tell you what your opponent can still hold. Steer the pile toward a suit they have shown they lack.",
  },
];

export const RULES_FAQS: Faq[] = [
  {
    question: "How many cards do you deal in Crazy Eights with two players?",
    answer:
      "Five cards each, from one 52-card deck. The rest is the stock, and its top card is turned up to start the pile. Many two-player tables deal seven for a longer hand, which the game offers as a house rule.",
  },
  {
    question: "What happens when you play an eight?",
    answer:
      "Eights are wild: an eight can go on any card. Whoever plays it names the suit to follow, any of the four, its own included, and the next player must play that suit or another eight.",
  },
  {
    question: "What if you can't play a card?",
    answer:
      "Draw from the stock, one card at a time, until you draw one that fits, and play it. If the stock is gone and nothing fits, you pass.",
  },
  {
    question: "Can you go out on an eight?",
    answer:
      "Yes. Going out on an eight ends the hand at once, so no suit is named.",
  },
  {
    question: "How do you score Crazy Eights?",
    answer:
      "The first player out scores the cards left in the other hand: 50 for each eight, 10 for each king, queen, jack, and ten, 1 for each ace, and the number on the rest. The standard game is to 100.",
  },
  {
    question: "What if neither player can play?",
    answer:
      "If the stock is gone and neither player can play, the hand is blocked and ends. The player holding the lower count scores the difference; equal counts score nothing.",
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
      "Start the FaceTime call first, then open Crazy Eights and start the match. SharePlay appears once the call is already active. Everyone on the call needs the app installed and up to date, on iPhone, iPad, or Mac. SharePlay isn't available on Apple TV.",
  },
  {
    question: "My achievements or leaderboard scores are missing.",
    answer:
      "Achievements and leaderboards live in your Game Center profile, not in the app, and follow the Apple Account you're signed in with. If they look empty on a second device, check that it's signed into the same account.",
  },
  {
    question: "Does my progress carry between devices?",
    answer:
      "Match progress and settings are stored on the device itself. Nothing is collected or synced by the developer. Your Game Center record (wins, streaks, best hand, and eights played) does follow your Apple Account across devices.",
  },
  {
    question: "The game wouldn't let me play a card.",
    answer:
      "Only a card that fits can be played: one that matches the top card in suit or rank, or an eight. After an eight, it has to be the suit that was named (the marker beside the pile shows it) or another eight. Cards that don't fit are dimmed. How to Play in the app walks through it, and so do the complete rules here.",
    link: { label: "Read the complete rules", href: "/how-to-play" },
  },
  {
    question: "Why can't I draw when I have a card that fits?",
    answer:
      "Under the standard rules you draw only when nothing fits. To draw anyway and save a card for later, turn on the Draw by choice house rule before a match against the computer.",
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
      "In Settings, switch Daily reminder on or off. It comes once a day around the time you usually play and stops by itself if you haven't opened the app for three days. If it won't switch on, notifications for Crazy Eights are off in your device's settings. It's a local notification. Nothing is sent anywhere. (Not on Apple TV or Android TV.)",
  },
  {
    question: "How do I get the Four-Leaf, Hazelwood, Eights, and Gilt looks?",
    answer:
      "Win. Three wins against Ivy, the Easy computer, earn the Four-Leaf card-back color, three against Hazel the Hazelwood table, and three against Jinx the Eights card back. A gold medal on a Daily Deal earns the Gilt card-back color. Tap Your Record on the home screen to see the ladder and how close you are. They can't be bought.",
  },
  {
    question: "Where does the Daily Deal's target come from?",
    answer:
      "Jinx, the Hard computer, plays the day's hand from your seat on your device, and her best result is the target, so everyone gets the same one. Match or beat it for gold; win the hand for silver, and finish it for bronze.",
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
  gameNoun: "crazy eights",
  kind: "a two-player card game",
  supportEmail: SUPPORT.email,
  privacyEmail: PRIVACY.contactEmail,
};
