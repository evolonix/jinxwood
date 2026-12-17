import { AppLink } from "../../../_components/app-link";
import {
  FactList,
  RulesPage,
  TipGrid,
  type RuleSectionContent,
} from "../../_components/rules-page";
import {
  GAME,
  HOUSE_RULES,
  PLATFORM_LIST,
  RULES_FACTS,
  RULES_FAQS,
  RULES_TIPS,
} from "../_lib/content";
import { route } from "../_lib/routes";

/**
 * The full Go Fish rules for two players, as the game plays them by default:
 * its design plan's rules (sections 3 and 4), the rulings in its review
 * packet, and its in-game How to Play. If the game's rules change, this page
 * changes with it.
 */
const SECTIONS: RuleSectionContent[] = [
  {
    id: "at-a-glance",
    nav: "At a glance",
    title: "The game at a glance",
    body: (
      <>
        <p>
          Go Fish is the card game of asking and remembering. You ask the other
          player for a rank you hold, take every card of it they have, or hear
          &ldquo;Go fish!&rdquo; and draw from the pond. Collect all four cards
          of a rank and you&apos;ve made a book. When every book is made, the
          player with more of them wins.
        </p>
        <FactList facts={RULES_FACTS} />
      </>
    ),
  },
  {
    id: "the-deal",
    nav: "The deal",
    title: "The cards and the deal",
    body: (
      <>
        <p>
          One ordinary 52-card deck, no jokers. Suits never matter: only the
          ranks do, from ace to king.
        </p>
        <p>
          Each player is dealt seven cards. The rest are spread face down in the
          middle as the <strong>pond</strong>. The first dealer is chosen at
          random, the deal alternates every game, and the player who didn&apos;t
          deal asks first.
        </p>
      </>
    ),
  },
  {
    id: "asking",
    nav: "Asking",
    title: "Asking",
    body: (
      <>
        <p>
          On your turn, ask the other player for a rank you hold: &ldquo;Got any
          sevens?&rdquo; You can only ask for a rank you already have at least
          one of.
        </p>
        <p>
          If they have any, they hand over <strong>every</strong> card of that
          rank. That&apos;s a <strong>catch</strong>, and you ask again, for the
          same rank or another.
        </p>
        <p>
          In the app, you ask by tapping a card in your hand, and the cards
          slide across when they&apos;re handed over.
        </p>
      </>
    ),
  },
  {
    id: "go-fish",
    nav: "Go fish",
    title: "Go fish",
    body: (
      <>
        <p>
          If they have none, they say &ldquo;Go fish!&rdquo; and you draw one
          card from the pond. Draw the rank you asked for and it counts as a
          catch: you show it and ask again. Otherwise the card joins your hand
          and the turn passes.
        </p>
        <p>
          A player who runs out of cards draws from the pond and carries on.
        </p>
      </>
    ),
  },
  {
    id: "books",
    nav: "Books",
    title: "Books",
    body: (
      <>
        <p>
          All four cards of one rank make a <strong>book</strong>. A book is
          laid down as soon as it&apos;s made, and making one on your turn earns
          another ask, however you made it: from a catch or from the pond.
        </p>
        <p>
          A book dealt to you whole is laid down at the start of your first
          turn.
        </p>
      </>
    ),
  },
  {
    id: "winning",
    nav: "Winning",
    title: "Winning",
    body: (
      <>
        <p>
          The game ends when all 13 books are made, and the player with more
          books wins. Thirteen can&apos;t be split evenly, so there&apos;s never
          a tie with books of four.
        </p>
        <p>
          Play a <strong>Single Game</strong>, about five minutes, or{" "}
          <strong>Best of Three</strong>, where the first to win two games takes
          the match.
        </p>
      </>
    ),
  },
  {
    id: "house-rules",
    nav: "House rules",
    title: "House rules",
    body: (
      <>
        <p>
          Both off to start, and set before a game against the computer. The
          Daily Deal, the guided first game, and online play always use the
          standard rules above.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          {HOUSE_RULES.map(([name, effect]) => (
            <li key={name}>
              <strong>{name}:</strong> {effect}
            </li>
          ))}
        </ul>
        <p>
          Pairs is the usual way to play with the youngest children. A Pairs
          game can end in a tie, which counts as a draw; in Best of Three, a
          drawn game counts for neither player. One catch a turn takes away
          every extra ask: catches, a lucky fish, and books.
        </p>
      </>
    ),
  },
  {
    id: "fair-play",
    nav: "Fair play",
    title: "Played straight",
    body: (
      <>
        <p>
          The computer sees only what you could see: its own hand and what was
          asked aloud. It never sees your hand or the pond. No peeking and no
          stacked deals. Every shuffle is fair. Jinx simply has a perfect
          memory.
        </p>
        <p>
          You can tap any card in the pond, but what you draw was settled by the
          shuffle, so both players in an online match, and everyone playing the
          same Daily Deal, get the same cards.
        </p>
        <p>
          The <strong>Daily Deal</strong> is one game a day against Hazel, the
          same cards for everyone. Your score is the books you make. Match or
          beat Jinx&apos;s best from your seat for gold; beat Hazel for silver,
          and finish the game for bronze. Read how the target is set on the{" "}
          <AppLink to={route("/support")}>support page</AppLink>.
        </p>
      </>
    ),
  },
  {
    id: "strategy",
    nav: "Strategy",
    title: "Four tips for more books",
    body: (
      <>
        <p>
          The rules above are the whole game. With two players, these are the
          habits that turn knowing them into winning with them.
        </p>
        <TipGrid tips={RULES_TIPS} />
      </>
    ),
  },
];

export default function HowToPlay() {
  return (
    <RulesPage
      title="How to play Go Fish"
      intro="Go Fish is the card game of asking and remembering: ask for a rank you hold, take every card of it the other player has, or go fish from the pond. Here is the whole ruleset for two players: the deal, asking, going fishing, books, winning, and the house rules."
      about={{ name: "Go Fish (card game)" }}
      operatingSystems={GAME.operatingSystems}
      platformList={PLATFORM_LIST}
      sections={SECTIONS}
      faqs={RULES_FAQS}
      sidebarNote="Your hand grouped by rank with a count on each, and every book laid down for you."
      referee={`Learning it at the table is easier with a referee. ${GAME.app.name} groups your hand by rank, counts the books on each side, and against Ivy shows the ranks she's known to hold.`}
      note={GAME.rules.note}
      closing={{
        heading: "Now find someone to play",
        body: `Three computer opponents on ${PLATFORM_LIST}. Online matches over Game Center on Apple devices, and SharePlay over FaceTime on iPhone, iPad, and Mac.`,
      }}
      glow={GAME.theme.glow}
    />
  );
}
