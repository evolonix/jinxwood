// Everything the Canasta pages say, sourced from the review packet Jason
// approved on 2026-12-18 (Docs/ReviewPacket.md in the rummy-500 repo, which
// covers both games: section 5, with the Game Center names from section 2, the
// short Daily Deal from section 6 and the rulings from section 8), the game's
// store listing kits (Docs/StoreListing.md and Docs/PlayListing.md in the
// canasta repo), its Game Center copy (Docs/GameCenter-Copy.md), its design
// plan's rules (Docs/GameDesignPlan.md, sections 3 and 4) and its in-game How
// to Play (MenuView.Rules.cs and HouseRules.cs). The rules prose itself is on
// how-to-play/page.tsx.
//
// Like Golf's, this file is not loaded by scripts/build-routes.mjs: seo.ts
// spells its titles out, so this one may import shared helpers.

import type { KitPrivacyFacts } from "../../_components/kit-privacy";
import type { KitTermsFacts } from "../../_components/kit-terms";
import type { KitGame } from "../../_lib/kit-game";
import { kitDevices } from "../../_lib/kit-shots";
import type { Badge, Faq, Platform, Tip } from "../../_lib/types";

/* -- The stores ----------------------------------------------------------- */
// Canasta is in neither store yet, so the pages show "Coming soon" where the
// badges go. When a listing opens, set its `live`; the badges, the support
// page's store links and the structured data follow. The App Store record
// exists (App Store Connect, App Information, "Apple ID").
export const STORE = {
  live: false,
  appId: "6845087411",
  slug: "canasta-two-handed",
  /** The version the pages describe. */
  version: "1.0",
} as const;

export const STORE_URL = `https://apps.apple.com/app/${STORE.slug}/id${STORE.appId}`;

export const PLAY = {
  packageName: "games.jinxwood.canasta",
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
// optimized into public/media/canasta/img/gc/*.webp. Names are the game's own
// (Docs/GameCenter-Copy.md), in the packet's order.
export const ACHIEVEMENTS: Badge[] = [
  { file: "ach.first_win", name: "Welcome to the Table" },
  { file: "ach.natural_canasta", name: "Pure and Simple" },
  { file: "ach.concealed", name: "Nothing Up My Sleeve" },
  { file: "ach.four_red_threes", name: "Seeing Red" },
  { file: "ach.pile_15", name: "Basket Case" },
  { file: "ach.three_canastas", name: "Hat Trick" },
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
  { file: "lb.hand.best", name: "Best Single Deal" },
  { file: "lb.canastas.total", name: "Total Canastas" },
];

/* -- The home page -------------------------------------------------------- */
const TRUST = [
  "Free to try for 14 days",
  "One purchase, no subscription, no ads",
  "Every count kept for you",
] as const;

// No `screenshots` yet: the store captures are taken with the store art,
// before submission, and join the page then (as Golf's do).
export const GAME: KitGame = {
  app: {
    name: "Canasta: Two-Handed",
    shortName: "Canasta",
    subtitle: "Wild cards, canastas, 5,000",
    category: "Games · Card & Strategy",
    tagline: "Two decks, two players, one race to 5,000.",
    closer: "See you at 5,000.",
    version: STORE.version,
  },
  operatingSystems: "iOS, iPadOS, macOS, tvOS, Android, ChromeOS",
  hero: {
    headline: "Canasta for two",
    subhead: `Two decks, wild cards, and the race to 5,000. Three computer opponents, a free Daily Deal, and a guided first deal. On ${PLATFORM_LIST}.`,
    trust: TRUST,
  },
  theme: {
    hero: "from-canasta-600 via-canasta-800 to-canasta-950",
    glow: "text-canasta-600/40",
  },
  platforms: PLATFORMS,
  features: {
    heading: "Everything a Canasta player wants",
    intro:
      "The classic rules for two, a pile that can swing a deal by hundreds of points, and opponents who count every card, so every turn comes down to one question: take the pile, or freeze it?",
    items: [
      {
        title: "The classic rules, for two",
        body: "Fifteen cards each, two drawn a turn, jokers and twos wild, red threes for bonuses and black threes to block, the frozen pile, and two canastas to go out. An always frozen pile, drawing one card, one canasta to go out, and a game to 3,000 are a switch away.",
        icon: "cards",
      },
      {
        title: "Built for a long game",
        body: "The race to 5,000 saves itself after every play, so you can pick it up tomorrow or next week exactly where you left it. A single deal takes ten to fifteen minutes.",
        icon: "trophy",
      },
      {
        title: "A guided first deal",
        body: "New to Canasta, or used to playing four-handed? Play a real deal against Ivy with a short tip at each step: wild cards, a first meld that reaches 50, taking the pile with a pair, the threes, the freeze, a canasta, and going out. A coach names your costliest choice after every deal.",
        icon: "book",
      },
      {
        title: "The Daily Deal",
        body: "One deal a day, the same cards for everyone, and free for good. Beat Jinx's score on those cards to win gold. Build a streak, with streak freezes for the days life gets in the way.",
        icon: "calendar",
      },
      {
        title: "Three opponents, and a ladder",
        body: "Ivy melds everything the moment she can, Hazel keeps her pairs and saves a black three for when it counts, and Jinx counts all 108 cards. Beat each one three times to earn a new look.",
        icon: "cpu",
      },
      {
        title: "Online, and on FaceTime",
        body: "Find a quick match or invite a friend through Game Center, or play on a FaceTime call with SharePlay on iPhone, iPad, and Mac. (Apple devices only.)",
        icon: "globe",
      },
      {
        title: "Make it yours",
        body: "Nine table themes, card backs in six patterns and ten colors, three game speeds, and haptics. Four of those looks can only be won: the Turquoise and Hibiscus colors, the Cactus Flower table, and the Basket card back.",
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
        "Soon. Canasta is on its way to the App Store and Google Play, and the store badges will appear on this page the day it's available.",
    },
    {
      question: "What does it cost?",
      answer:
        "Nothing to start: every opponent and mode is free for 14 days from the moment you start the trial. After that, one purchase unlocks the full game for good. The Daily Deal and the guided first deal stay free either way.",
    },
    {
      question: "Which rules does it use?",
      answer:
        "The classic Canasta rules, with the standard changes for two players: 15 cards each, two cards drawn from the stock each turn, and two canastas needed to go out. Everything else is the four-player game you may know: wild jokers and twos, red and black threes, the frozen pile, and a first-meld minimum that climbs with your score.",
      link: { label: "Read the full rules", href: "/how-to-play" },
    },
    {
      question: "I play four-handed. What changes?",
      answer:
        "Three things: you're dealt 15 cards, you draw two a turn, and you need two canastas to go out. The guided game has a short version that shows only those.",
    },
    {
      question: "How long is a game?",
      answer:
        "A deal takes ten to fifteen minutes and a game to 5,000 about an hour, so the game saves itself and waits for you. A single deal or a game to 3,000 is quicker.",
    },
    {
      question: "Can I play with family and friends?",
      answer:
        "Yes, on Apple devices: through Game Center or on a FaceTime call with SharePlay. Online play is part of the one-time unlock once the trial ends. It isn't on Android.",
    },
    {
      question: "Does the computer peek?",
      answer:
        "Never. It sees only its own hand and what was played on the table. Jinx just remembers every card.",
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
      "Canasta is a race to 5,000 points. Here's the shape of it, from the deal to going out.",
    linkText: "complete Canasta rules",
    steps: [
      {
        heading: "The cards",
        body: "Two decks and four jokers; jokers and twos are wild.",
      },
      {
        heading: "The deal",
        body: "15 each; red threes are laid out at once and replaced.",
      },
      {
        heading: "A turn",
        body: "Draw two from the stock, or take the whole pile by melding its top card (a frozen pile takes a natural pair); meld; discard.",
      },
      {
        heading: "Melds",
        body: "Three or more of a rank, at least two of them natural and no more than three wild; seven make a canasta.",
      },
      {
        heading: "Going out",
        body: "With two canastas, meld or discard your last card.",
      },
      {
        heading: "Scoring",
        body: "Card values and bonuses for you, cards left in hand against you; first to 5,000 wins.",
      },
    ],
    table: {
      title: "What scores",
      rows: [
        { name: "Joker", detail: "wild", points: "50" },
        { name: "Ace or two", detail: "twos are wild", points: "20" },
        { name: "Eight to king", detail: "each", points: "10" },
        { name: "Four to seven", detail: "and black threes", points: "5" },
        { name: "Natural canasta", detail: "no wild cards", points: "500" },
        { name: "Mixed canasta", detail: "one to three wild", points: "300" },
      ],
    },
    note: "Follows the classic rules of Canasta, with the standard changes for two players and the gaps filled by common convention.",
  },
  achievements: {
    heading: "Achievements to chase",
    intro:
      "Sixteen on Game Center, fourteen on Google Play Games. Canastas, big piles, concealed hands, and streaks earn them, and five leaderboards on each rank you against other players.",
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
  { term: "Deck", value: "Two decks and four jokers, 108 cards" },
  { term: "Dealt", value: "15 cards each" },
  { term: "Wild cards", value: "Jokers and twos" },
  { term: "Goal", value: "The first to 5,000 points" },
  { term: "Match", value: "A Single Deal, or the Game to 5,000" },
  { term: "A deal takes", value: "Ten to fifteen minutes" },
];

/** The first meld's minimum, by the score at the start of the deal. */
export const FIRST_MELD: { term: string; value: string }[] = [
  { term: "Below zero", value: "15" },
  { term: "0 to 1,495", value: "50" },
  { term: "1,500 to 2,995", value: "90" },
  { term: "3,000 or more", value: "120" },
];

/** The house rules, as the game's House Rules screen words them. */
export const HOUSE_RULES: readonly (readonly [string, string])[] = [
  [
    "Always frozen",
    "The pile can only ever be taken with a natural pair from your hand.",
  ],
  [
    "Draw one",
    "Draw one card from the stock each turn, not two. Slower and tighter.",
  ],
  ["One canasta", "One canasta is enough to go out. Shorter deals."],
  ["Game target", "Play the full game to 5,000, or a shorter one to 3,000."],
];

export const RULES_TIPS: Tip[] = [
  {
    heading: "Keep your pairs",
    body: "A natural pair is the only way into a frozen pile. Hold pairs of the ranks the other player keeps throwing, and a big pile can be yours.",
  },
  {
    heading: "Freeze it when it hurts them",
    body: "A wild card on the pile freezes it for both of you. When the pile is big and the other player is waiting for it, a wild discard shuts the door.",
  },
  {
    heading: "Save a black three",
    body: "A black three on top of the pile stops the next player from taking it. Keep one for the turn the pile would be worth the most to them.",
  },
  {
    heading: "Go out while they're loaded",
    body: "Cards left in a hand count against their owner. Once you have two canastas, going out while the other player holds a full hand can swing the deal.",
  },
];

export const RULES_FAQS: Faq[] = [
  {
    question: "How many cards do you deal in two-handed Canasta?",
    answer:
      "Fifteen cards each, from two decks and four jokers. The next card is turned up to start the discard pile, and the rest is the stock.",
  },
  {
    question: "Which cards are wild in Canasta?",
    answer:
      "Jokers and twos. A meld needs at least two natural cards and can hold no more than three wild ones.",
  },
  {
    question: "What is a canasta?",
    answer:
      "A meld of seven or more cards of one rank. With no wild cards it's a natural canasta, worth 500; with one to three, a mixed canasta, worth 300.",
  },
  {
    question: "When is the discard pile frozen?",
    answer:
      "When it holds a wild card or a red three, and for you alone until you've made your first meld. A frozen pile can be taken only with a natural pair of its top card.",
  },
  {
    question: "What do red and black threes do?",
    answer:
      "A red three is laid down as soon as you get it and replaced from the stock. Each is worth 100, all four 800, but they count against you if you never melded. A black three on top of the pile blocks the next player from taking it, and black threes can be melded only when going out.",
  },
  {
    question: "How many points do you need for your first meld?",
    answer:
      "It climbs with your score at the start of the deal: 50 below 1,500, 90 below 3,000, and 120 from there. With a score below zero, 15 is enough. Bonuses don't count toward it.",
  },
  {
    question: "How do you go out in two-handed Canasta?",
    answer:
      "Once you have two canastas, meld all your cards, or meld all but one and discard it. Going out is worth 100, and going out concealed, in one turn with no earlier meld, is worth 200.",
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
      "Start the FaceTime call first, then open Canasta and start the match. SharePlay appears once the call is already active. Everyone on the call needs the app installed and up to date, on iPhone, iPad, or Mac. SharePlay isn't available on Apple TV.",
  },
  {
    question: "My achievements or leaderboard scores are missing.",
    answer:
      "Achievements and leaderboards live in your Game Center profile, not in the app, and follow the Apple Account you're signed in with. If they look empty on a second device, check that it's signed into the same account.",
  },
  {
    question: "Does my progress carry between devices?",
    answer:
      "Game progress and settings, a game to 5,000 in progress included, are stored on the device itself. Nothing is collected or synced by the developer. Your Game Center record (wins, streaks, and canastas) does follow your Apple Account across devices.",
  },
  {
    question: "Can I stop a game and finish it later?",
    answer:
      "Yes. A game to 5,000 saves itself after every play, so you can close the app and carry on exactly where you left it, tomorrow or next week, on the same device.",
  },
  {
    question: "Why can't I take the pile?",
    answer:
      "The pile can't be taken when its top card is a wild card or a three, and a frozen pile needs a natural pair of its top card from your hand. Until your first meld, the pile is frozen for you, and the top card has to help your meld reach the minimum. Tap the pile and one line says why.",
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
      "The Daily Deal and the guided first deal stay free, every day, for good, and a game you'd already started can always be finished. Single Deals and Games to 5,000 against the computer, and online play, need the one-time unlock. Bought it on another device? Restore Purchases, on the unlock screen and in Settings, brings it back.",
  },
  {
    question: "How do streak freezes work?",
    answer:
      "Every 7 days in a row of the Daily Deal earns a streak freeze, and you can hold two. Miss a day and a freeze covers it the next time you play, so the streak carries on. Miss more days than you have freezes and the streak starts over, but you keep the freezes.",
  },
  {
    question: "How do I turn the daily reminder on or off?",
    answer:
      "In Settings, switch Daily reminder on or off. It comes once a day around the time you usually play and stops by itself if you haven't opened the app for three days. If it won't switch on, notifications for Canasta are off in your device's settings. It's a local notification. Nothing is sent anywhere. (Not on Apple TV or Android TV.)",
  },
  {
    question:
      "How do I get the Turquoise, Cactus Flower, Basket, and Hibiscus looks?",
    answer:
      "Win. Three wins against Ivy, the Easy computer, earn the Turquoise card-back color, three against Hazel the Cactus Flower table, and three against Jinx the Basket card back. A gold medal on a Daily Deal earns the Hibiscus card-back color. Tap Your Record on the home screen to see the ladder and how close you are. They can't be bought.",
  },
  {
    question: "Where does the Daily Deal's target come from?",
    answer:
      "The Daily Deal is one deal against Hazel, played to one canasta so it's shorter, and your score is how much more you score than she does. Jinx, the Hard computer, plays the day's deal from your seat, on your device, and her margin over Hazel is the target, so everyone gets the same one. Match or beat it for gold; outscore Hazel for silver, and finish the deal for bronze.",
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
  gameNoun: "Canasta",
  kind: "a two-player card game",
  supportEmail: SUPPORT.email,
  privacyEmail: PRIVACY.contactEmail,
};
