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
  COLUMN_SCORES,
  GAME,
  HOUSE_RULES,
  PLATFORM_LIST,
  RULES_FACTS,
  RULES_FAQS,
  RULES_SHOT,
  RULES_TIPS,
} from "../_lib/content";
import { route } from "../_lib/routes";

/**
 * The full six-card golf rules for two players, as the game plays them by
 * default: its design plan's rules (section 3) and its in-game How to Play. If
 * the game's rules change, this page changes with it.
 */
const SECTIONS: RuleSectionContent[] = [
  {
    id: "at-a-glance",
    nav: "At a glance",
    title: "The game at a glance",
    body: (
      <>
        <p>
          Golf is a card game for two where the lowest score wins. Each of you
          has six cards face down in front of you, and you take turns drawing
          one and trading it for a card in your grid, trying to bring your total
          down. Pair two cards in a column and they score nothing. Turn your
          last card and the hole is nearly over.
        </p>
        <FactList facts={RULES_FACTS} />
      </>
    ),
  },
  {
    id: "the-cards",
    nav: "The cards",
    title: "The cards and what they score",
    body: (
      <>
        <p>
          One ordinary 52-card deck, no jokers. Every card in your grid counts
          toward your score for the hole, and low is good:
        </p>
        <ScoreTable
          id="card-values"
          caption="What each card scores in six-card golf"
          columns={["Card", "Why", "Points"]}
          rows={CARD_VALUES}
        />
      </>
    ),
  },
  {
    id: "the-deal",
    nav: "The deal",
    title: "The deal",
    body: (
      <>
        <p>
          The first dealer is chosen at random, and the deal alternates every
          hole. Each player gets six cards face down, laid out in two rows of
          three. That&apos;s your grid. The next card is turned face up to start
          the discard pile, and the rest of the deck goes face down beside it as
          the <strong>stock</strong>.
        </p>
        <p>
          Before anyone plays, both players turn any two of their own cards face
          up. You choose at the same time, so neither of you gets to react to
          the other. The player who didn&apos;t deal goes first.
        </p>
      </>
    ),
  },
  {
    id: "a-turn",
    nav: "A turn",
    title: "A turn",
    body: (
      <>
        <p>
          Draw one card, either the top of the stock or the top of the discard
          pile. Then swap it for any card in your grid, face up or face down.
          The card you swap in stays face up, and the old card goes to the
          discard pile.
        </p>
        <p>
          You can swap a face-down card without looking at it first. It&apos;s
          turned over as it goes to the discard pile, for better or worse.
          That&apos;s the heart of the game.
        </p>
        <p>
          A card drawn from the stock may go straight to the discard pile
          instead, and your turn is over. A card taken from the discard pile has
          to be swapped in.
        </p>
      </>
    ),
  },
  {
    id: "pairs",
    nav: "Pairs",
    title: "Pairs in a column",
    body: (
      <>
        <p>
          Your grid has three columns of two cards. Two cards of the same rank
          in one column cancel each other out:
        </p>
        <ScoreTable
          id="column-scores"
          caption="How a column scores in six-card golf"
          columns={["Column", "When", "Scores"]}
          rows={COLUMN_SCORES}
        />
        <p>
          So a pair of queens, worth 20 apart, scores nothing at all. A pair of
          kings is no better than two kings apart, and a pair of twos is worse:
          minus 4 becomes 0.
        </p>
      </>
    ),
  },
  {
    id: "going-out",
    nav: "Going out",
    title: "Going out",
    body: (
      <>
        <p>
          When a player turns their last face-down card, by a swap or a flip,
          they have <strong>gone out</strong>. The other player has one more
          turn, then every card still face down is turned face up and the hole
          is scored.
        </p>
        <p>
          Going out ends the hole on your terms, but the other player still gets
          a turn to improve. If the stock is used up before anyone goes out, the
          hole ends at once and every card is turned and scored.
        </p>
        <p>
          In the app, the last cards turn one at a time, worst suspense last.
          Paired columns clear to zero, and each side&apos;s total counts up.
        </p>
      </>
    ),
  },
  {
    id: "the-match",
    nav: "The match",
    title: "Winning the match",
    body: (
      <>
        <p>
          Play a <strong>single hole</strong>, where the lower score wins and a
          tie is played again, or <strong>Nine Holes</strong>, the full game.
          Each hole&apos;s score goes on the scorecard, and the lowest total
          after nine holes wins. A tied match plays one more hole at a time
          until it&apos;s settled.
        </p>
        <p>
          A score below zero is possible, and good: two twos in different
          columns and a king or two can take a hole under par.
        </p>
      </>
    ),
  },
  {
    id: "house-rules",
    nav: "House rules",
    title: "House rules and layouts",
    body: (
      <>
        <p>
          All off to start, and set before a match against the computer. The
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
          The same screen offers two other layouts. Card values and the
          nine-hole match are the same in all three, and each keeps its own
          record.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Four-card:</strong> a 2 by 2 grid. Each player looks once at
            their two near cards, then all four stay face down, and a card
            swapped in goes face down too. In place of drawing, a player may
            knock: the other player takes one more turn and the hole is scored.
            A memory game as much as a card game.
          </li>
          <li>
            <strong>Nine-card:</strong> a 3 by 3 grid, three cards turned at the
            start. A column scores 0 only when all three cards match.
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
          The computer sees only what you could see: the face-up cards and the
          discard pile. It doesn&apos;t know its own face-down cards any more
          than you know yours. No peeking and no stacked deals. Every shuffle is
          fair.
        </p>
        <p>
          The <strong>Daily Deal</strong> is one hole a day against Hazel, the
          same cards for everyone. Your score is what your grid scores on the
          day&apos;s hole. Match or beat Jinx&apos;s best from your seat for
          gold; beat Hazel for silver, and finish the hole for bronze. Read how
          the target is set on the{" "}
          <AppLink to={route("/support")}>support page</AppLink>.
        </p>
      </>
    ),
  },
  {
    id: "strategy",
    nav: "Strategy",
    title: "Four tips for a lower score",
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
      title="How to play golf, the card game"
      intro="Six-card golf is the quick, clever card game where the lowest score wins: six cards face down, one turn at a time to trade them for better, and nine holes against an opponent doing the same. Here is the whole ruleset: the deal, what each card scores, pairs, going out, and the nine-hole match."
      about={{ name: "Golf (card game)", alternateName: "Six-card golf" }}
      operatingSystems={GAME.operatingSystems}
      platformList={PLATFORM_LIST}
      sections={SECTIONS}
      faqs={RULES_FAQS}
      sidebarNote="Your running score counted, any pair-making swap marked, and every hole scored for you."
      shot={RULES_SHOT}
      referee={`Learning it at the table is easier with a referee. ${GAME.app.name} keeps a running score of every card showing, marks any swap that makes a pair, and scores every hole on a real golf card.`}
      note={GAME.rules.note}
      closing={{
        heading: "Now find someone to play",
        body: `Three computer opponents on ${PLATFORM_LIST}. Online matches over Game Center on Apple devices, and SharePlay over FaceTime on iPhone, iPad, and Mac.`,
      }}
      glow={GAME.theme.glow}
    />
  );
}
