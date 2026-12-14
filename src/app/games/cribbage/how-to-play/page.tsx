import { AppLink } from "../../../_components/app-link";
import {
  FactList,
  RulesPage,
  ScoreTable,
  TipGrid,
  type RuleSectionContent,
} from "../../_components/rules-page";
import {
  CARD_VALUES,
  GAME,
  PLATFORM_LIST,
  PLAY_SCORES,
  RULES_FACTS,
  RULES_FAQS,
  RULES_SHOT,
  RULES_TIPS,
  SHOW_SCORES,
} from "../_lib/content";
import { route } from "../_lib/routes";

/**
 * The full cribbage rules for two players, as the game plays them by default:
 * its design plan's rules (section 3) and its in-game How to Play. If the
 * game's rules change, this page changes with it.
 */
const SECTIONS: RuleSectionContent[] = [
  {
    id: "at-a-glance",
    nav: "At a glance",
    title: "The game at a glance",
    body: (
      <>
        <p>
          Cribbage is a card game for two, scored on a board. Each hand, you
          keep four of six cards and give two to the crib, peg points as you
          take turns laying cards toward 31, then count your hand with a shared
          starter card. Points are pegged as they come, and the first to 121
          wins, even in the middle of a hand.
        </p>
        <FactList facts={RULES_FACTS} />
      </>
    ),
  },
  {
    id: "the-cards",
    nav: "The cards",
    title: "The cards and what they count",
    body: (
      <>
        <p>
          One ordinary 52-card deck, no jokers. Kings rank high and aces low:
          the ace runs with the two, never with the king. For fifteens and the
          running count of the play, each card counts:
        </p>
        <ScoreTable
          id="card-values"
          caption="What each card counts in cribbage"
          columns={["Card", "Counts as", "Points"]}
          rows={CARD_VALUES}
        />
      </>
    ),
  },
  {
    id: "the-deal",
    nav: "The deal",
    title: "The deal and the crib",
    body: (
      <>
        <p>
          The first dealer is chosen at random, and the deal changes hands every
          hand. The dealer gives each player six cards.
        </p>
        <p>
          From your six, choose two to lay face down in the{" "}
          <strong>crib</strong>. The crib is a third hand, counted for the
          dealer at the end of the hand. The four you keep are your hand.
        </p>
        <p>
          In your own crib, throw cards that score together: a 5, a pair, two
          that make fifteen. In the other player&apos;s crib, throw cards that
          are far apart, and never a 5 if you can help it.
        </p>
      </>
    ),
  },
  {
    id: "the-starter",
    nav: "The starter",
    title: "The cut and the starter",
    body: (
      <>
        <p>
          The player who didn&apos;t deal cuts the deck, and the dealer turns
          the top card face up: the <strong>starter</strong>. It counts as a
          fifth card in both hands and the crib in the show.
        </p>
        <p>
          If the starter is a jack, that&apos;s <strong>his heels</strong>, and
          the dealer pegs 2 at once.
        </p>
      </>
    ),
  },
  {
    id: "the-play",
    nav: "The play",
    title: "The play",
    body: (
      <>
        <p>
          The player who didn&apos;t deal lays the first card face up and says
          its value. Then you take turns laying one card each, saying the
          running total, which may never pass 31. You peg as you go:
        </p>
        <ScoreTable
          id="play-scores"
          caption="What scores during the play in cribbage"
          columns={["Score", "When", "Points"]}
          rows={PLAY_SCORES}
        />
        <p>
          If you have no card that fits under 31, it&apos;s a{" "}
          <strong>Go</strong>. The other player plays on as far as they can, and
          whoever lays the last card pegs 1, or 2 for exactly 31. Then the count
          starts again from zero, with the other player leading, until every
          card is played.
        </p>
        <p>
          In the app, cards that won&apos;t fit are dimmed, and Go is offered
          only when none of yours will.
        </p>
      </>
    ),
  },
  {
    id: "the-show",
    nav: "The show",
    title: "The show",
    body: (
      <>
        <p>
          Each hand of four is counted with the starter: first the player who
          didn&apos;t deal, then the dealer, then the crib for the dealer. A
          card can be part of more than one combination, and every combination
          counts separately:
        </p>
        <ScoreTable
          id="show-scores"
          caption="What scores in the show in cribbage"
          columns={["Score", "For", "Points"]}
          rows={SHOW_SCORES}
        />
        <p>
          The crib scores a flush only with all five cards. The best hand is 29:
          three 5s and the jack of the starter&apos;s suit, with the fourth 5
          turned.
        </p>
      </>
    ),
  },
  {
    id: "the-board",
    nav: "The board",
    title: "The board and the game",
    body: (
      <>
        <p>
          Each player has two pegs. A score moves the back peg past the front
          one by that many holes, so the gap between them always shows the last
          score.
        </p>
        <p>
          The board runs to 121, twice around. The first peg into the last hole
          wins at once, even before the dealer has counted. The non-dealer
          counts first in the show, which can be the difference at the end.
        </p>
        <p>
          Win before the other player reaches 91 and it&apos;s a{" "}
          <strong>skunk</strong>; before 61, a <strong>double skunk</strong>.
          The board marks both lines. In a <strong>Short Game</strong> to 61,
          once around the board, winning before the other player reaches 31 is a
          skunk.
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
          All off to start, and set before a match against the computer. The
          Daily Deal, the guided first game, and online play always use the
          standard rules above.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Count your own:</strong> count your hand and crib yourself.
            Nothing is counted for you, and the scorecard shows what each hand
            was really worth.
          </li>
          <li>
            <strong>Muggins:</strong> with Count your own on, points a count
            misses go to the other player.
          </li>
          <li>
            <strong>Game target:</strong> play to 121, or to 61 for the Short
            Game.
          </li>
        </ul>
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
          The computer sees only what you could see: its own cards, the cards
          played, and the count. No peeking and no rigged cuts. Every shuffle is
          fair.
        </p>
        <p>
          The <strong>Daily Deal</strong> is two hands a day against Hazel, one
          as the dealer and one not, the same cards for everyone. Your score is
          the points you peg over both hands, less Hazel&apos;s. A win that
          matches or beats Jinx&apos;s best margin from your seat is gold, any
          other win over Hazel silver, and finishing bronze. Read how the target
          is set on the <AppLink to={route("/support")}>support page</AppLink>.
        </p>
      </>
    ),
  },
  {
    id: "strategy",
    nav: "Strategy",
    title: "Four tips for a stronger game",
    body: (
      <>
        <p>
          The rules above are the whole game. These are the habits that turn
          knowing them into winning with them.
        </p>
        <TipGrid tips={RULES_TIPS} />
      </>
    ),
  },
];

export default function HowToPlay() {
  return (
    <RulesPage
      title="How to play cribbage"
      intro="Cribbage is the great two-player card game: six cards, a crib, a starter, and a board to keep score. Here is the whole ruleset: the deal and the crib, his heels, the play to 31 and the Go, counting the show, his nobs, the board, and skunks."
      about={{ name: "Cribbage" }}
      operatingSystems={GAME.operatingSystems}
      platformList={PLATFORM_LIST}
      sections={SECTIONS}
      faqs={RULES_FAQS}
      sidebarNote="Every hand and crib counted, every point pegged, and unplayable cards dimmed for you."
      shot={RULES_SHOT}
      referee={`Learning it at the table is easier with a referee. ${GAME.app.name} keeps the running count of the play, dims the cards that won't fit, and counts and pegs every hand and crib for you.`}
      note={GAME.rules.note}
      closing={{
        heading: "Now find someone to play",
        body: `Three computer opponents on ${PLATFORM_LIST}. Online matches over Game Center on Apple devices, and SharePlay over FaceTime on iPhone, iPad, and Mac.`,
      }}
      glow={GAME.theme.glow}
    />
  );
}
