// Everything the War pages say, sourced from the review packet Jason approved
// on 2026-12-16 (Docs/ReviewPacket.md in the war repo, section 5), the game's
// store listing kits (Docs/StoreListing.md and Docs/PlayListing.md), its Game
// Center copy (Docs/GameCenter-Copy.md), its design plan's rules
// (Docs/GameDesignPlan.md, sections 3 and 4) and its in-game How to Play
// (MenuView.Rules.cs and HouseRules.cs). Where the packet and the game differ,
// the game wins: Three-Card War's winnings lie face down. The rules prose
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
// War is in neither store yet, so the pages show "Coming soon" where the
// badges go. When a listing opens, set its `live`; the badges, the support
// page's store links and the structured data follow. The App Store record
// exists (App Store Connect, App Information, "Apple ID").
export const STORE = {
  live: false,
  appId: "6845088368",
  slug: "war-classic",
  /** The version the pages describe. */
  version: "1.0",
} as const;

export const STORE_URL = `https://apps.apple.com/app/${STORE.slug}/id${STORE.appId}`;

export const PLAY = {
  packageName: "games.jinxwood.war",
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
// optimized into public/media/war/img/gc/*.webp. Names are the game's own
// (Docs/GameCenter-Copy.md), in the packet's order.
export const ACHIEVEMENTS: Badge[] = [
  { file: "ach.first_win", name: "Welcome to the Table" },
  { file: "ach.war_won", name: "This Means War" },
  { file: "ach.double_war", name: "Double Trouble" },
  { file: "ach.triple_war", name: "Triple Threat" },
  { file: "ach.four_aces", name: "All the Aces" },
  { file: "ach.full_war", name: "The Long Haul" },
  { file: "ach.quick_40", name: "Landslide" },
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
  { file: "lb.pot.best", name: "Biggest Pot" },
  { file: "lb.wars.total", name: "Wars Won" },
];

/* -- The home page -------------------------------------------------------- */
const TRUST = [
  "Classic War free forever",
  "One purchase, no subscription, no ads",
  "Big cards, one tap, nothing to read",
] as const;

// No `screenshots` yet: the store captures are taken with the store art,
// before submission, and join the page then (as Golf's do).
export const GAME: KitGame = {
  app: {
    name: "War: Classic",
    shortName: "War",
    subtitle: "Flip cards, win the war",
    category: "Games · Card & Family",
    tagline: "One deck, two players, and a war on every tie.",
    closer: "Flip the next card.",
    version: STORE.version,
  },
  operatingSystems: "iOS, iPadOS, macOS, tvOS, Android, ChromeOS",
  hero: {
    headline: "War, the card game everyone knows",
    subhead: `Classic War free forever, Three-Card War for when you want to win by playing well, and a free Daily Deal. On ${PLATFORM_LIST}.`,
    trust: TRUST,
  },
  theme: {
    hero: "from-war-600 via-war-800 to-war-950",
    glow: "text-war-600/40",
  },
  platforms: PLATFORMS,
  features: {
    heading: "Every battle, every war",
    intro:
      "The flip everyone learns first, played big and clear, and a three-card variant for when you want every battle to be your call.",
    items: [
      {
        title: "Classic War, free forever",
        body: "Split the deck, flip together, and the higher card takes both. Tie, and it's war. Quick War takes a few minutes; Full War plays until one side holds all 52, with autoplay when you'd rather watch.",
        icon: "cards",
      },
      {
        title: "Three-Card War",
        body: "The flip and the wars, with three cards in your hand and a choice every battle: spend your ace, or throw a two into a battle you'd lose anyway. Both of you choose at once, so it's about reading the other side.",
        icon: "trophy",
      },
      {
        title: "A guided first game",
        body: "New to Three-Card War? Play a real game against Ivy with a short tip at each step, and a coach names your costliest choice after every game.",
        icon: "book",
      },
      {
        title: "The Daily Deal",
        body: "One game of Three-Card War a day, the same cards for everyone, and free for good. Match or beat Jinx's count on those cards to win gold. Build a streak, with streak freezes for the days life gets in the way.",
        icon: "calendar",
      },
      {
        title: "Three opponents, and a ladder",
        body: "Ivy leads with her best card, Hazel keeps an ace back for the wars, and Jinx counts every card and reads how you play. Beat each one three times to earn a new look.",
        icon: "cpu",
      },
      {
        title: "Online, and on FaceTime",
        body: "Find a quick match or invite a friend through Game Center, or play on a FaceTime call with SharePlay on iPhone, iPad, and Mac. A grandparent and a grandchild can flip together from anywhere. (Apple devices only.)",
        icon: "globe",
      },
      {
        title: "Make it yours",
        body: "Eight table themes, card backs in six patterns and ten colors, three game speeds, and haptics. Four of those looks can only be won: the Cadet and Scarlet colors, the Throne Room table, and the Chevron card back.",
        icon: "palette",
      },
      {
        title: "No ads, no tracking",
        body: "No ads, no tracking, and no subscription. Classic War costs nothing, ever, and one purchase covers Three-Card War on every device on the store you bought it from.",
        icon: "shield",
      },
    ],
  },
  faqs: [
    {
      question: "When can I get it?",
      answer:
        "Soon. War is on its way to the App Store and Google Play, and the store badges will appear on this page the day it's available.",
    },
    {
      question: "What does it cost?",
      answer:
        "Classic War is free forever, Quick or Full, with house rules, and so are the Daily Deal and the guided first game. Three-Card War against the computer, online play, and SharePlay are free for 14 days from the moment you start the trial; after that, one purchase unlocks them for good. No subscription, no ads.",
    },
    {
      question: "Is classic War really all luck?",
      answer:
        "Yes, and the game says so. The cards decide every battle, so the computer opponents play it exactly alike and classic wins don't count toward the ladder. Three-Card War is where choices matter.",
    },
    {
      question: "What is Three-Card War?",
      answer:
        "A Jinxwood variant: each player holds three cards from the top of their stack and picks one for every battle, face down, and both turn together. A tie is a war, as in the classic game, fought with your hand. Won cards go to a pile beside your stack, and in a Full game they become your new stack when yours runs out.",
      link: { label: "Read the full rules", href: "/how-to-play" },
    },
    {
      question: "Can a young child play?",
      answer:
        "Yes. Classic War needs nothing read: big cards, one tap to flip, and the winning card glows.",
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
      "War is a race for the cards. Here's the shape of it, from the deal to the last battle.",
    linkText: "complete rules of War",
    steps: [
      {
        heading: "The cards",
        body: "One deck, ace high. Suits never matter.",
      },
      {
        heading: "The deal",
        body: "26 cards each, face down.",
      },
      {
        heading: "A battle",
        body: "Both of you turn your top card. The higher card takes both.",
      },
      {
        heading: "War",
        body: "A tie means one card face down and one face up each. The higher face-up card takes all of them, and another tie repeats it.",
      },
      {
        heading: "The game",
        body: "Quick War ends once through the deck, and most cards wins. Full War ends when one player has all 52.",
      },
      {
        heading: "Three-Card War",
        body: "A hand of three, a card chosen face down each battle, and the hand drawn back up to three.",
      },
    ],
    table: {
      title: "Who takes the cards",
      rows: [
        { name: "Higher card", detail: "takes both", points: "Wins" },
        { name: "Ace", detail: "beats every other card", points: "High" },
        { name: "Two", detail: "loses to every other card", points: "Low" },
        { name: "Same rank", detail: "a tie", points: "War" },
        { name: "Suits", detail: "never count", points: "None" },
      ],
    },
    note: "Follows the classic rules of War, with the gaps filled by common convention. Three-Card War is a Jinxwood variant.",
  },
  achievements: {
    heading: "Achievements to chase",
    intro:
      "Seventeen on Game Center, fifteen on Google Play Games. Wars, aces, comebacks, and streaks earn them, and five leaderboards on each rank you against other players.",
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
  { term: "Dealt", value: "26 cards each, face down" },
  { term: "Goal", value: "Win the cards" },
  { term: "Game", value: "Quick War or Full War" },
  { term: "Quick War takes", value: "About three minutes" },
];

/** The four games on the menu, as the game's Choose a Game screen has them. */
export const MODES: readonly (readonly [string, string, string])[] = [
  ["Quick War", "once through the deck, most cards wins", "About 3 min"],
  ["Full War", "until one player has all 52", "10 min or more"],
  ["Three-Card War", "hold three, choose one each battle", "About 5 min"],
  ["Three-Card War, Full", "hold three, until one player has all 52", "Varies"],
];

/** The house rules, as the game's House Rules screen words them. */
export const HOUSE_RULES: readonly (readonly [string, string])[] = [
  [
    "Three down",
    "In a war, each player puts three cards face down before the face-up card. Bigger pots, shorter games.",
  ],
  [
    "Battle limit",
    "A Full War ends after 300 battles, and whoever holds more cards wins.",
  ],
];

export const RULES_TIPS: Tip[] = [
  {
    heading: "Spend aces on big pots",
    body: "In Three-Card War an ace never loses a battle: at worst it meets the other ace and starts a war. Sent into a war, it can take every card in the pot. Keep one back when you can.",
  },
  {
    heading: "Lose cheaply",
    body: "If a battle looks lost, throw your lowest card into it. A two you give away costs less than a queen.",
  },
  {
    heading: "Count what's gone",
    body: "Every card both of you have turned is out of the way. Once three aces have been played, the last one is the only card that can beat your king.",
  },
  {
    heading: "Read the other side",
    body: "Both of you choose at once, so watch for habits. A player who leads high every time can be beaten by holding your best card back.",
  },
];

export const RULES_FAQS: Faq[] = [
  {
    question: "How many cards does each player get in War?",
    answer:
      "Half the deck: 26 cards each, dealt face down. Nobody looks at their cards; you turn them one at a time from the top.",
  },
  {
    question: "Is the ace high or low in War?",
    answer:
      "High. The ace beats every other card, then king, queen, jack, and down to the two, the lowest. Suits never matter.",
  },
  {
    question: "What happens when there's a tie in War?",
    answer:
      "It's war. Each player puts one card face down and one face up, and the higher face-up card takes every card on the table. If those tie too, it's another war.",
  },
  {
    question: "What if a player runs out of cards during a war?",
    answer:
      "A player down to their last card plays it face up, with no card face down, and can still win the war. A player with no card left to play loses.",
  },
  {
    question: "How long does a game of War take?",
    answer:
      "A full game, played until one player has all 52 cards, can run to hundreds of battles. Quick War goes once through the deck and takes about three minutes, which is why it's the game's first choice.",
  },
  {
    question: "Can a game of War end in a tie?",
    answer:
      "In Quick War, a game tied at 26 cards each is settled by one more battle. In Full War with the standard rules, a draw happens only when both players run out of cards in the same war.",
  },
  {
    question: "Is there any skill in War?",
    answer:
      "Not in the classic game: the cards decide every battle. Three-Card War adds a choice to each battle, and with it the skill.",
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
      "Start the FaceTime call first, then open War and start the match. SharePlay appears once the call is already active. Everyone on the call needs the app installed and up to date, on iPhone, iPad, or Mac. SharePlay isn't available on Apple TV.",
  },
  {
    question: "My achievements or leaderboard scores are missing.",
    answer:
      "Achievements and leaderboards live in your Game Center profile, not in the app, and follow the Apple Account you're signed in with. If they look empty on a second device, check that it's signed into the same account.",
  },
  {
    question: "Does my progress carry between devices?",
    answer:
      "Game progress and settings are stored on the device itself. Nothing is collected or synced by the developer. Your Game Center record (wins, streaks, your biggest pot, and wars won) does follow your Apple Account across devices.",
  },
  {
    question: "Does the opponent I pick matter in classic War?",
    answer:
      "No. Classic War is all luck: the cards decide every battle, so Ivy, Hazel, and Jinx play it exactly alike, and classic games don't count toward the opponent ladder. In Three-Card War, where you choose your card, they play very differently.",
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
      "Classic War, Quick or Full, stays free for good, and so do the Daily Deal and the guided first game. A game you'd already started can always be finished. Three-Card War against the computer, and online play, need the one-time unlock. Bought it on another device? Restore Purchases, on the unlock screen and in Settings, brings it back.",
  },
  {
    question: "How do streak freezes work?",
    answer:
      "Every 7 days in a row of the Daily Deal earns a streak freeze, and you can hold two. Miss a day and a freeze covers it the next time you play, so the streak carries on. Miss more days than you have freezes and the streak starts over, but you keep the freezes.",
  },
  {
    question: "How do I turn the daily reminder on or off?",
    answer:
      "In Settings, switch Daily reminder on or off. It comes once a day around the time you usually play and stops by itself if you haven't opened the app for three days. If it won't switch on, notifications for War are off in your device's settings. It's a local notification. Nothing is sent anywhere. (Not on Apple TV or Android TV.)",
  },
  {
    question:
      "How do I get the Cadet, Throne Room, Chevron, and Scarlet looks?",
    answer:
      "Win at Three-Card War. Three wins against Ivy, the Easy computer, earn the Cadet card-back color, three against Hazel the Throne Room table, and three against Jinx the Chevron card back. A gold medal on a Daily Deal earns the Scarlet card-back color. Tap Your Record on the home screen to see the ladder and how close you are. They can't be bought.",
  },
  {
    question: "Where does the Daily Deal's target come from?",
    answer:
      "Jinx, the Hard computer, plays the day's game of Three-Card War five times from your seat, on your device, and the most cards she ends with is the target, so everyone gets the same one. Match or beat it for gold; beat Hazel for silver, and finish the game for bronze.",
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
  gameNoun: "War",
  kind: "a two-player card game",
  supportEmail: SUPPORT.email,
  privacyEmail: PRIVACY.contactEmail,
  alsoFree:
    "Classic War, Quick or Full, is free forever and needs no trial or purchase.",
};
