// Everything the Go Fish pages say, sourced from the review packet Jason
// approved on 2026-12-16 (Docs/ReviewPacket.md in the war repo, section 5),
// the game's store listing kits (Docs/StoreListing.md and Docs/PlayListing.md
// in the go-fish repo), its Game Center copy (Docs/GameCenter-Copy.md), its
// design plan's rules (Docs/GameDesignPlan.md, sections 3 and 4) and its
// in-game How to Play (MenuView.Rules.cs and HouseRules.cs). Where the packet
// and the game differ, the game wins: Hazel remembers the last couple of asks.
// The rules prose itself is on how-to-play/page.tsx.
//
// Like Golf's, this file is not loaded by scripts/build-routes.mjs: seo.ts
// spells its titles out, so this one may import shared helpers.

import type { KitPrivacyFacts } from "../../_components/kit-privacy";
import type { KitTermsFacts } from "../../_components/kit-terms";
import type { KitGame } from "../../_lib/kit-game";
import { kitDevices } from "../../_lib/kit-shots";
import type { Badge, Faq, Platform, Tip } from "../../_lib/types";

/* -- The stores ----------------------------------------------------------- */
// Go Fish is in neither store yet, so the pages show "Coming soon" where the
// badges go. When a listing opens, set its `live`; the badges, the support
// page's store links and the structured data follow. The App Store record
// exists (App Store Connect, App Information, "Apple ID").
export const STORE = {
  live: false,
  appId: "6845087720",
  slug: "go-fish-classic",
  /** The version the pages describe. */
  version: "1.0",
} as const;

export const STORE_URL = `https://apps.apple.com/app/${STORE.slug}/id${STORE.appId}`;

export const PLAY = {
  packageName: "games.jinxwood.gofish",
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
// optimized into public/media/go-fish/img/gc/*.webp. Names are the game's own
// (Docs/GameCenter-Copy.md), in the packet's order.
export const ACHIEVEMENTS: Badge[] = [
  { file: "ach.first_win", name: "Welcome to the Table" },
  { file: "ach.fish_ask", name: "Fished It" },
  { file: "ach.catch_3", name: "Big Catch" },
  { file: "ach.close_win", name: "By a Fin" },
  { file: "ach.catch_run", name: "On a Roll" },
  { file: "ach.books_10", name: "Bookworm" },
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
  { file: "lb.books.total", name: "Total Books" },
  { file: "lb.books.best", name: "Most Books in a Game" },
];

/* -- The home page -------------------------------------------------------- */
const TRUST = [
  "Free to try for 14 days",
  "One purchase, no subscription, no ads",
  "Ask by tapping a card, nothing to read",
] as const;

// No `screenshots` yet: the store captures are taken with the store art,
// before submission, and join the page then (as Golf's do).
export const GAME: KitGame = {
  app: {
    name: "Go Fish: Classic",
    shortName: "Go Fish",
    subtitle: "Got any sevens? Go fish!",
    category: "Games · Card & Family",
    tagline: "Seven cards each, thirteen books, one pond.",
    closer: "Go fish.",
    version: STORE.version,
  },
  operatingSystems: "iOS, iPadOS, macOS, tvOS, Android, ChromeOS",
  hero: {
    headline: "Go Fish, the way you remember it",
    subhead: `Three computer opponents with very different memories, a free Daily Deal, and a guided first game. On ${PLATFORM_LIST}.`,
    trust: TRUST,
  },
  theme: {
    hero: "from-gofish-600 via-gofish-800 to-gofish-950",
    glow: "text-gofish-600/40",
  },
  platforms: PLATFORMS,
  features: {
    heading: "Everything a Go Fish player wants",
    intro:
      "The classic rules, a pond to fish from, and opponents who remember just enough, so every ask comes down to one question: what do they have, and what will your ask give away?",
    items: [
      {
        title: "The classic rules",
        body: "Ask for a rank you hold, take every card of it, or go fish from the pond. A catch earns another ask, and so does fishing the card you asked for. Want it gentler? Pairs instead of books of four, and one catch a turn, are a switch away.",
        icon: "cards",
      },
      {
        title: "A memory game underneath",
        body: "With two players, every ask tells you a card the other player holds. Remember it, and know what your own asks give away.",
        icon: "trophy",
      },
      {
        title: "A guided first game",
        body: "New to Go Fish? Play a real deal with a short tip at each step: a catch, a trip to the pond, a first book. A coach names your costliest slip after every game.",
        icon: "book",
      },
      {
        title: "The Daily Deal",
        body: "One deal a day, the same cards for everyone, and free for good. Match or beat Jinx's books on those cards to win gold. Build a streak, with streak freezes for the days life gets in the way.",
        icon: "calendar",
      },
      {
        title: "Three opponents, and a ladder",
        body: "Ivy asks for what she has most of and forgets what you asked, Hazel remembers your last couple of asks, and Jinx never forgets one. Beat each three times to earn a new look.",
        icon: "cpu",
      },
      {
        title: "Online, and on FaceTime",
        body: "Find a quick match or invite a friend through Game Center, or say “Go fish!” out loud on a FaceTime call with SharePlay on iPhone, iPad, and Mac. (Apple devices only.)",
        icon: "globe",
      },
      {
        title: "Make it yours",
        body: "Nine table themes, card backs in six patterns and ten colors, three game speeds, and haptics. Four of those looks can only be won: the Goldfish and Seafoam colors, The Deep table, and the Minnows card back.",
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
        "Soon. Go Fish is on its way to the App Store and Google Play, and the store badges will appear on this page the day it's available.",
    },
    {
      question: "What does it cost?",
      answer:
        "Nothing to start: every opponent and mode is free for 14 days from the moment you start the trial. After that, one purchase unlocks the full game for good. The Daily Deal and the guided first game stay free either way.",
    },
    {
      question: "Which rules does it use?",
      answer:
        "The classic rules for two: seven cards each, ask for a rank you hold, a catch or fishing the card you asked for earns another ask, and books of four. Most books wins, and with thirteen books there's never a tie.",
      link: { label: "Read the full rules", href: "/how-to-play" },
    },
    {
      question: "Can a young child play?",
      answer:
        "Yes. Asking is done by tapping a card, and every answer is a picture and a sound as well as words. Pairs, a house rule, is the usual way to play with the youngest.",
    },
    {
      question: "Does the computer peek?",
      answer:
        "Never. It sees only its own hand and remembers only what was said and shown at the table. Jinx just has a perfect memory.",
    },
    {
      question: "Can I play with family and friends?",
      answer:
        "Yes, on Apple devices: through Game Center or on a FaceTime call with SharePlay. Online play is part of the one-time unlock once the trial ends. It isn't on Android.",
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
      "Go Fish is a race to make the most books. Here's the shape of it, from the deal to the thirteenth book.",
    linkText: "complete Go Fish rules",
    steps: [
      {
        heading: "The cards",
        body: "One deck. Suits never matter.",
      },
      {
        heading: "The deal",
        body: "Seven cards each; the rest is the pond.",
      },
      {
        heading: "Asking",
        body: "Ask for a rank you hold. If they have it, they hand over every one and you go again.",
      },
      {
        heading: "Go fish",
        body: "If not, draw from the pond. The card you asked for is a catch, and you go again.",
      },
      {
        heading: "Books",
        body: "Four of a kind is a book, laid down at once.",
      },
      {
        heading: "The end",
        body: "When all 13 books are made, most books wins.",
      },
    ],
    table: {
      title: "Books",
      rows: [
        { name: "A book", detail: "all four of a rank", points: "1" },
        { name: "In the deck", detail: "one for each rank", points: "13" },
        { name: "To win", detail: "more than the other player", points: "7+" },
        { name: "Pairs", detail: "a house rule: books of two", points: "26" },
      ],
    },
    note: "Follows the classic rules of Go Fish for two players, with the gaps filled by common convention.",
  },
  achievements: {
    heading: "Achievements to chase",
    intro:
      "Fifteen on Game Center, thirteen on Google Play Games. Catches, books, close wins, and streaks earn them, and five leaderboards on each rank you against other players.",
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
  { term: "Dealt", value: "7 cards each" },
  { term: "Goal", value: "The most books of four" },
  { term: "Match", value: "A single game, or Best of Three" },
  { term: "A game takes", value: "About five minutes" },
];

/** The house rules, as the game's House Rules screen words them. */
export const HOUSE_RULES: readonly (readonly [string, string])[] = [
  [
    "Pairs",
    "Books are pairs, not fours. Ask for a rank and get one card. 26 books, and a tie is possible.",
  ],
  [
    "One catch a turn",
    "A catch does not earn another ask. Gentler, and it stops long runs.",
  ],
];

export const RULES_TIPS: Tip[] = [
  {
    heading: "Ask it back",
    body: "When the other player asks for sevens, they hold a seven. Ask for sevens on your turn and you'll catch it, unless they've made the book.",
  },
  {
    heading: "Mind what you give away",
    body: "Every ask tells the other player a rank you hold. A rank you asked for and missed is one they may ask you for next.",
  },
  {
    heading: "Ask where the cards are",
    body: "Holding three sevens means only one is left anywhere. A rank you hold one of has three more out there to catch.",
  },
  {
    heading: "Fish less, catch more",
    body: "Once the pond is empty, every card of a rank you hold that isn't in your hand is in theirs, so every ask catches.",
  },
];

export const RULES_FAQS: Faq[] = [
  {
    question: "How many cards do you deal in Go Fish with two players?",
    answer:
      "Seven cards each. The rest of the deck goes face down in the middle as the pond.",
  },
  {
    question: "Can you ask for a rank you don't have?",
    answer:
      "No. You can only ask for a rank you already hold at least one of, so every ask tells the other player something.",
  },
  {
    question: "What happens if you fish the card you asked for?",
    answer:
      "It counts as a catch: you show it and ask again. Any other card joins your hand and the turn passes, unless it completes a book.",
  },
  {
    question: "What is a book in Go Fish?",
    answer:
      "All four cards of one rank. A book is laid down as soon as it's made, and making one on your turn earns another ask.",
  },
  {
    question: "What if a player runs out of cards?",
    answer:
      "They draw a card from the pond and carry on. With two players, nobody is ever left with no cards while books are still to be made.",
  },
  {
    question: "Can Go Fish end in a tie?",
    answer:
      "Not with books of four: there are thirteen books, so one player always has more. With Pairs, the house rule, there are 26 books and a tie is possible.",
  },
  {
    question: "How do you win Go Fish?",
    answer:
      "When all thirteen books have been made, the player with more books wins. In Best of Three, the first to win two games takes the match.",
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
      "Start the FaceTime call first, then open Go Fish and start the match. SharePlay appears once the call is already active. Everyone on the call needs the app installed and up to date, on iPhone, iPad, or Mac. SharePlay isn't available on Apple TV.",
  },
  {
    question: "My achievements or leaderboard scores are missing.",
    answer:
      "Achievements and leaderboards live in your Game Center profile, not in the app, and follow the Apple Account you're signed in with. If they look empty on a second device, check that it's signed into the same account.",
  },
  {
    question: "Does my progress carry between devices?",
    answer:
      "Game progress and settings are stored on the device itself. Nothing is collected or synced by the developer. Your Game Center record (wins, streaks, and books) does follow your Apple Account across devices.",
  },
  {
    question: "Why can't I ask for some ranks?",
    answer:
      "In Go Fish you can only ask for a rank you already hold, so you ask by tapping a card in your hand. How to Play in the app walks through it, and so do the complete rules here.",
    link: { label: "Read the complete rules", href: "/how-to-play" },
  },
  {
    question: "What is the memory strip?",
    answer:
      "Against Ivy, small cards along the foot of the other hand show each rank she's known to hold: one she asked for, until she hands it over or makes a book. For young players, Settings › Memory strip for all shows it against every opponent, and the coach stays quiet.",
  },
  {
    question: "Can I play on Apple TV with a controller?",
    answer:
      "Yes. The Apple TV version is built for the Siri Remote and game controllers, and controllers also work on iPhone, iPad, and Mac.",
  },
  {
    question: "What happens when my free trial ends?",
    answer:
      "The Daily Deal and the guided first game stay free, every day, for good, and a game you'd already started can always be finished. Single Games and Best of Three against the computer, and online play, need the one-time unlock. Bought it on another device? Restore Purchases, on the unlock screen and in Settings, brings it back.",
  },
  {
    question: "How do streak freezes work?",
    answer:
      "Every 7 days in a row of the Daily Deal earns a streak freeze, and you can hold two. Miss a day and a freeze covers it the next time you play, so the streak carries on. Miss more days than you have freezes and the streak starts over, but you keep the freezes.",
  },
  {
    question: "How do I turn the daily reminder on or off?",
    answer:
      "In Settings, switch Daily reminder on or off. It comes once a day around the time you usually play and stops by itself if you haven't opened the app for three days. If it won't switch on, notifications for Go Fish are off in your device's settings. It's a local notification. Nothing is sent anywhere. (Not on Apple TV or Android TV.)",
  },
  {
    question:
      "How do I get the Goldfish, The Deep, Minnows, and Seafoam looks?",
    answer:
      "Win. Three wins against Ivy, the Easy computer, earn the Goldfish card-back color, three against Hazel The Deep table, and three against Jinx the Minnows card back. A gold medal on a Daily Deal earns the Seafoam card-back color. Tap Your Record on the home screen to see the ladder and how close you are. They can't be bought.",
  },
  {
    question: "Where does the Daily Deal's target come from?",
    answer:
      "Jinx, the Hard computer, plays the day's deal five times from your seat, on your device, and her most books is the target, so everyone gets the same one. Match or beat it for gold; beat Hazel, with 7 books or more, for silver, and finish the game for bronze.",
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
  updated: "December 16, 2026",
  applePolicyUrl: "https://www.apple.com/legal/privacy/",
  googlePolicyUrl: "https://policies.google.com/privacy",
  contactEmail: "privacy@jinxwood.games",
};

export const TERMS: KitTermsFacts = {
  updated: "December 16, 2026",
  appleEulaUrl:
    "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
  googlePlayTermsUrl: "https://play.google.com/about/play-terms/",
  gameNoun: "Go Fish",
  kind: "a two-player card game",
  supportEmail: SUPPORT.email,
  privacyEmail: PRIVACY.contactEmail,
};
