// Everything the Rummy 500 pages say, sourced from the review packet Jason
// approved on 2026-12-18 (Docs/ReviewPacket.md in the rummy-500 repo, section
// 5, with its Game Center names from section 2 and its rulings from section
// 8), the game's store listing kits (Docs/StoreListing.md and
// Docs/PlayListing.md), its Game Center copy (Docs/GameCenter-Copy.md), its
// design plan's rules (Docs/GameDesignPlan.md, sections 3 and 4) and its
// in-game How to Play (MenuView.Rules.cs and HouseRules.cs). The rules prose
// itself is on how-to-play/page.tsx.
//
// Like Golf's, this file is not loaded by scripts/build-routes.mjs: seo.ts
// spells its titles out, so this one may import shared helpers.

import type { KitPrivacyFacts } from "../../_components/kit-privacy";
import type { KitTermsFacts } from "../../_components/kit-terms";
import type { KitGame } from "../../_lib/kit-game";
import { kitDevices } from "../../_lib/kit-shots";
import type { Badge, Faq, Platform, Tip } from "../../_lib/types";

/* -- The stores ----------------------------------------------------------- */
// Rummy 500 is in neither store yet, so the pages show "Coming soon" where the
// badges go. When a listing opens, set its `live`; the badges, the support
// page's store links and the structured data follow. The App Store record
// exists (App Store Connect, App Information, "Apple ID").
export const STORE = {
  live: false,
  appId: "6845087042",
  slug: "rummy-500-classic",
  /** The version the pages describe. */
  version: "1.0",
} as const;

export const STORE_URL = `https://apps.apple.com/app/${STORE.slug}/id${STORE.appId}`;

export const PLAY = {
  packageName: "games.jinxwood.rummy500",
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

/** The devices the support form offers. */
export const DEVICES = kitDevices();

/* -- Game Center and Google Play Games ------------------------------------ */
// Card artwork baked by the game's GameCenterArtBaker into Docs/gc-assets/,
// optimized into public/media/rummy-500/img/gc/*.webp. Names are the game's
// own (Docs/GameCenter-Copy.md), in the packet's order.
export const ACHIEVEMENTS: Badge[] = [
  { file: "ach.first_win", name: "Welcome to the Table" },
  { file: "ach.caught_full", name: "Caught Holding" },
  { file: "ach.hand_150", name: "Big Spread" },
  { file: "ach.pile_10", name: "The Whole Pile" },
  { file: "ach.layoff_out", name: "Borrowed Exit" },
  { file: "ach.four_aces", name: "Ace Collector" },
  { file: "ach.clean_game", name: "Never in the Red" },
  { file: "ach.comeback", name: "Back from the Brink" },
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
  { file: "lb.pile.best", name: "Biggest Pile Taken" },
];

/* -- The home page -------------------------------------------------------- */
const TRUST = [
  "Free to try for 14 days",
  "One purchase, no subscription, no ads",
  "Every point counted for you",
] as const;

// No `screenshots` yet: the store captures are taken with the store art,
// before submission, and join the page then (as Golf's do).
export const GAME: KitGame = {
  app: {
    name: "Rummy 500: Classic",
    shortName: "Rummy 500",
    subtitle: "Meld, lay off, take the pile",
    category: "Games · Card & Strategy",
    tagline: "One deck, two players, thirteen cards each.",
    closer: "See you at 500.",
    version: STORE.version,
  },
  operatingSystems: "iOS, iPadOS, macOS, tvOS, Android, ChromeOS",
  hero: {
    headline: "Rummy 500, the classic way",
    subhead: `The rummy where the whole discard pile is yours for the taking. Three computer opponents, a free Daily Deal, and a guided first hand. On ${PLATFORM_LIST}.`,
    trust: TRUST,
  },
  theme: {
    hero: "from-rummy500-600 via-rummy500-800 to-rummy500-950",
    glow: "text-rummy500-600/40",
  },
  platforms: PLATFORMS,
  features: {
    heading: "Everything a Rummy 500 player wants",
    intro:
      "The classic rules, a spread pile worth fighting over, and opponents who know what it's worth, so every turn comes down to one question: draw from the stock, or dig into the pile?",
    items: [
      {
        title: "The classic rules",
        body: "Sets and runs, aces high or low, lay-offs on any meld on the table, and the spread discard pile. A single hand takes about five minutes; the game to 500 is a proper evening. A free top card, a discard to go out, and a game to 300 are a switch away.",
        icon: "cards",
      },
      {
        title: "The pile is the game",
        body: "Any card in the discard pile can be yours, with every card above it, as long as you play it at once. The table marks the cards you can use and what each pickup would make.",
        icon: "trophy",
      },
      {
        title: "A guided first hand",
        body: "New to Rummy 500, or coming from gin? Play a real hand against Ivy with a short tip at each step: a set, a run, a lay-off, a pickup from deep in the pile, and going out. A coach names your costliest choice after every hand.",
        icon: "book",
      },
      {
        title: "The Daily Deal",
        body: "One hand a day, the same cards for everyone, and free for good. Beat Jinx's score on those cards to win gold. Build a streak, with streak freezes for the days life gets in the way.",
        icon: "calendar",
      },
      {
        title: "Three opponents, and a ladder",
        body: "Ivy lays her melds down the moment she has them, Hazel reads the pile before she feeds it, and Jinx knows what every discard is worth to you. Beat each one three times to earn a new look.",
        icon: "cpu",
      },
      {
        title: "Online, and on FaceTime",
        body: "Find a quick match or invite a friend through Game Center, or play on a FaceTime call with SharePlay on iPhone, iPad, and Mac. (Apple devices only.)",
        icon: "globe",
      },
      {
        title: "Make it yours",
        body: "Nine table themes, card backs in six patterns and ten colors, three game speeds, and haptics. Four of those looks can only be won: the Ivory and Rum colors, the Sundown table, and the Paisley card back.",
        icon: "palette",
      },
      {
        title: "No ads, no tracking",
        body: "No ads, no tracking, and no subscription. One purchase covers every device on the store you bought it from.",
        icon: "shield",
      },
    ],
  },
  faqs: [
    {
      question: "When can I get it?",
      answer:
        "Soon. Rummy 500 is on its way to the App Store and Google Play, and the store badges will appear on this page the day it's available.",
    },
    {
      question: "What does it cost?",
      answer:
        "Nothing to start: every opponent and mode is free for 14 days from the moment you start the trial. After that, one purchase unlocks the full game for good. The Daily Deal and the guided first hand stay free either way.",
    },
    {
      question: "Which rules does it use?",
      answer:
        "The classic rules for two: 13 cards each, sets and runs of three or more, lay-offs on any meld, and any card in the discard pile can be taken with everything above it, as long as it is played at once. Melds count for you, cards left in your hand count against you, and the first to 500 wins.",
      link: { label: "Read the full rules", href: "/how-to-play" },
    },
    {
      question: "How is it different from gin rummy?",
      answer:
        "Melds go on the table as you make them, and score. You can play on the other player's melds. And the discard pile is spread out, so a card from deep in it can be yours.",
    },
    {
      question: "Can I play with family and friends?",
      answer:
        "Yes, on Apple devices: through Game Center or on a FaceTime call with SharePlay. Online play is part of the one-time unlock once the trial ends. It isn't on Android.",
    },
    {
      question: "Does the computer peek?",
      answer:
        "Never. It sees only its own hand and what was played on the table.",
    },
    {
      question: "Does it work offline?",
      answer: "Yes. Playing the computer needs no connection and no account.",
    },
    {
      question: "What happens to my data?",
      answer:
        "Nothing is collected. Your games and settings stay on your device.",
    },
    {
      question: "Does my purchase work on both iPhone and Android?",
      answer:
        "No, the stores sell separately. Within each, one purchase covers all your devices.",
    },
  ],
  rules: {
    heading: "The game in six steps",
    intro:
      "Rummy 500 is a race to 500 points. Here's the shape of it, from the deal to the last card.",
    linkText: "complete Rummy 500 rules",
    steps: [
      {
        heading: "The cards",
        body: "One deck; aces 15 (or 1 in a run below the two), faces 10, the rest their number.",
      },
      {
        heading: "The deal",
        body: "13 each, one card up to start the pile.",
      },
      {
        heading: "A turn",
        body: "Draw from the stock, or take any card in the pile with every card above it and play that card at once; lay down melds and lay-offs; discard.",
      },
      {
        heading: "Melds",
        body: "Three or four of a kind, or three or more in a row in one suit.",
      },
      {
        heading: "Going out",
        body: "The hand ends when a player has no cards left, or when the stock is gone and the player to draw stops.",
      },
      {
        heading: "Scoring",
        body: "The cards you melded count for you, the cards in your hand against you; first to 500 wins.",
      },
    ],
    table: {
      title: "Card values",
      rows: [
        { name: "Ace", detail: "or 1 in a run below the two", points: "15" },
        { name: "King, queen, jack", detail: "each", points: "10" },
        { name: "Two to ten", detail: "their number", points: "2 to 10" },
        { name: "To win", detail: "the first to reach it", points: "500" },
      ],
    },
    note: "Follows the classic rules of Rummy 500 for two players, with the gaps filled by common convention.",
  },
  achievements: {
    heading: "Achievements to chase",
    intro:
      "Seventeen on Game Center, fifteen on Google Play Games. Big pickups, big hands, comebacks, and streaks earn them, and five leaderboards on each rank you against other players.",
    items: ACHIEVEMENTS,
    leaderboards: LEADERBOARDS,
  },
};

/* -- The full rules page (/how-to-play) ----------------------------------- */
// The prose is on how-to-play/page.tsx; the tables and questions live here.
// Every value is the game's own default rules (GameDesignPlan.md, sections 3
// and 4, and the packet's rulings).

/** The at-a-glance table at the top of /how-to-play. */
export const RULES_FACTS: { term: string; value: string }[] = [
  { term: "Players", value: "2" },
  { term: "Deck", value: "52 cards, no jokers" },
  { term: "Dealt", value: "13 cards each" },
  { term: "Goal", value: "The first to 500 points" },
  { term: "Match", value: "A Single Hand, or the Game to 500" },
  { term: "A hand takes", value: "About five minutes" },
];

/** The house rules, as the game's House Rules screen words them. */
export const HOUSE_RULES: readonly (readonly [string, string])[] = [
  [
    "Free top card",
    "The top card of the pile may be taken into your hand without melding it. Deeper cards must still be played at once.",
  ],
  [
    "Discard to go out",
    "You must end the hand with a discard, so your last card can't be melded.",
  ],
  ["Game target", "Play the full game to 500, or a shorter one to 300."],
];

export const RULES_TIPS: Tip[] = [
  {
    heading: "Mind what you feed the pile",
    body: "Every card you discard can come back to the other player with everything above it. A card that fits a meld on the table, or pairs with one in the pile, is a gift.",
  },
  {
    heading: "Dig deep when it pays",
    body: "A pickup from deep in the pile brings every card above it into your hand. It's worth it when they make melds, and costly when they're high cards you could be caught holding.",
  },
  {
    heading: "Lay off on their melds",
    body: "A card that fits the other player's meld scores for you just the same, and it's one card fewer you could be caught holding.",
  },
  {
    heading: "Don't sit on high cards",
    body: "An ace left in your hand costs 15 and a face card 10. When the other player is down to a few cards, meld them or let them go.",
  },
];

export const RULES_FAQS: Faq[] = [
  {
    question: "How many cards do you deal in Rummy 500 with two players?",
    answer:
      "Thirteen cards each. The next card is turned up to start the discard pile, and the rest of the deck is the stock.",
  },
  {
    question: "Is the ace high or low in Rummy 500?",
    answer:
      "Either: ace, two, three and queen, king, ace are both runs, but a run never turns the corner from king to two. An ace is worth 15, or 1 when it's the low card of a run.",
  },
  {
    question: "Can you take any card from the discard pile?",
    answer:
      "Yes, as long as you take every card above it too, and play the card you picked that turn, in a new meld or laid off on a meld on the table. The cards that came with it are yours to keep or meld.",
  },
  {
    question: "Can you lay off on the other player's melds?",
    answer:
      "Yes. A card that fits any meld on the table, yours or theirs, can be laid off, and its points are yours.",
  },
  {
    question: "Do you have to discard to go out?",
    answer:
      "No. You can meld or lay off your last card, and the hand ends the moment a player has no cards left. With the house rule Discard to go out, the last card has to be a discard.",
  },
  {
    question: "What happens when the stock runs out?",
    answer:
      "The player to draw may still take from the pile, or stop. Stopping ends the hand, and the cards left in each hand count against their owner.",
  },
  {
    question: "How do you win Rummy 500?",
    answer:
      "Be the first to 500 points. If both players pass 500 in the same hand, the higher score wins, and an exact tie means another hand.",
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
      "Start the FaceTime call first, then open Rummy 500 and start the match. SharePlay appears once the call is already active. Everyone on the call needs the app installed and up to date, on iPhone, iPad, or Mac. SharePlay isn't available on Apple TV.",
  },
  {
    question: "My achievements or leaderboard scores are missing.",
    answer:
      "Achievements and leaderboards live in your Game Center profile, not in the app, and follow the Apple Account you're signed in with. If they look empty on a second device, check that it's signed into the same account.",
  },
  {
    question: "Does my progress carry between devices?",
    answer:
      "Game progress and settings are stored on the device itself. Nothing is collected or synced by the developer. Your Game Center record (wins, streaks, and your best hand) does follow your Apple Account across devices.",
  },
  {
    question: "Why can't I take a card from the pile?",
    answer:
      "A card you take from the pile has to be played that turn, in a new meld or laid off on a meld on the table, so it can only be taken when your hand, or the cards above it, can make that happen. Tap a pile card and the table shows what it would make, or why you can't take it. The top card follows the same rule unless the house rule Free top card is on.",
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
      "The Daily Deal and the guided first hand stay free, every day, for good, and a game you'd already started can always be finished. Single Hands and Games to 500 against the computer, and online play, need the one-time unlock. Bought it on another device? Restore Purchases, on the unlock screen and in Settings, brings it back.",
  },
  {
    question: "How do streak freezes work?",
    answer:
      "Every 7 days in a row of the Daily Deal earns a streak freeze, and you can hold two. Miss a day and a freeze covers it the next time you play, so the streak carries on. Miss more days than you have freezes and the streak starts over, but you keep the freezes.",
  },
  {
    question: "How do I turn the daily reminder on or off?",
    answer:
      "In Settings, switch Daily reminder on or off. It comes once a day around the time you usually play and stops by itself if you haven't opened the app for three days. If it won't switch on, notifications for Rummy 500 are off in your device's settings. It's a local notification. Nothing is sent anywhere. (Not on Apple TV or Android TV.)",
  },
  {
    question: "How do I get the Ivory, Sundown, Paisley, and Rum looks?",
    answer:
      "Win. Three wins against Ivy, the Easy computer, earn the Ivory card-back color, three against Hazel the Sundown table, and three against Jinx the Paisley card back. A gold medal on a Daily Deal earns the Rum card-back color. Tap Your Record on the home screen to see the ladder and how close you are. They can't be bought.",
  },
  {
    question: "Where does the Daily Deal's target come from?",
    answer:
      "The Daily Deal is one hand against Hazel, and your score is how much more you score than she does. Jinx, the Hard computer, plays the day's hand from your seat, on your device, and her margin over Hazel is the target, so everyone gets the same one. Match or beat it for gold; outscore Hazel for silver, and finish the hand for bronze.",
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
  updated: "December 18, 2026",
  applePolicyUrl: "https://www.apple.com/legal/privacy/",
  googlePolicyUrl: "https://policies.google.com/privacy",
  contactEmail: "privacy@jinxwood.games",
};

export const TERMS: KitTermsFacts = {
  updated: "December 18, 2026",
  appleEulaUrl:
    "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  googlePlayTermsUrl: "https://play.google.com/about/play-terms/",
  gameNoun: "Rummy 500",
  kind: "a two-player card game",
  supportEmail: SUPPORT.email,
  privacyEmail: PRIVACY.contactEmail,
};
