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
  GAME_BONUSES,
  HAND_SCORES,
  PLATFORM_LIST,
  RULES_FACTS,
  RULES_FAQS,
  RULES_SHOT,
  RULES_TIPS,
} from "../_lib/content";

/**
 * The full gin rummy rules for two players, as the game plays them by default:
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
          Gin rummy is a card game for two. Each of you holds ten cards and
          takes turns drawing one and throwing one away, trying to arrange your
          hand into melds. Whatever won&apos;t fit is your deadwood, and once
          yours is low enough you may knock and end the hand. The lower count
          scores.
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
          One ordinary 52-card deck, no jokers. Kings are high and aces are low:
          the ace runs with the two, never with the king.
        </p>
        <p>
          Cards in melds count nothing. Every card left over counts against you
          as deadwood:
        </p>
        <ScoreTable
          id="card-values"
          caption="What each card counts as deadwood"
          columns={["Card", "Counts as", "Points"]}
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
          The first dealer is chosen at random. The dealer gives each player ten
          cards, one at a time. The next card is turned face up to start the
          discard pile: that card is the <strong>upcard</strong>. The rest of
          the deck goes face down beside it as the <strong>stock</strong>.
        </p>
        <p>
          On the first turn, the non-dealer may take the upcard or pass. If they
          pass, the dealer gets the same choice. If both pass, the non-dealer
          draws from the stock, and play goes on as normal.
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
          pile, then discard one card face up on the pile. A card you just took
          from the discard pile can&apos;t go straight back on the same turn.
        </p>
        <p>
          The game sorts your hand for you as you play: melds at the left,
          deadwood at the right, with its count beside it.
        </p>
      </>
    ),
  },
  {
    id: "melds",
    nav: "Melds",
    title: "Melds: sets and runs",
    body: (
      <>
        <p>A meld is either of these:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            A <strong>set</strong>: three or four cards of the same rank, such
            as three sevens.
          </li>
          <li>
            A <strong>run</strong>: three or more cards in a row in one suit,
            such as the 4, 5, and 6 of hearts. A run can start low with the ace
            (A, 2, 3) but can&apos;t wrap past the king, so Q, K, A is not a
            run.
          </li>
        </ul>
        <p>
          A card can be in only one meld at a time. When one card could finish a
          set or a run, the hand is arranged the way that leaves the least
          deadwood, and if two ways tie, you choose which melds to lay down when
          you knock.
        </p>
      </>
    ),
  },
  {
    id: "knocking",
    nav: "Knocking",
    title: "Knocking and gin",
    body: (
      <>
        <p>
          When your deadwood is <strong>10 or less</strong> after your discard,
          you may <strong>knock</strong>: you end the hand with that discard,
          and both hands go face up. Knocking is your choice. You can play on
          and try for a lower count.
        </p>
        <p>
          No deadwood at all is <strong>gin</strong>: every card in your hand is
          in a meld. Gin scores a bonus, and nobody may{" "}
          <AppLink href="#laying-off">lay off</AppLink> against it.
        </p>
        <p>
          In the app, a Knock button appears whenever some discard would leave
          you at 10 or less (it says Gin! when one would leave you none). Press
          it, then the card to knock with.
        </p>
      </>
    ),
  },
  {
    id: "laying-off",
    nav: "Laying off",
    title: "Laying off",
    body: (
      <>
        <p>
          After a knock, the other player may <strong>lay off</strong>: add any
          of their unmatched cards that fit the knocker&apos;s melds. That can
          be the fourth card of a set, or the next card of a run, one at a time,
          so a run can grow by several. Cards laid off stop counting as
          deadwood. The game picks the best layoffs for you.
        </p>
        <p>Nobody lays off against gin.</p>
      </>
    ),
  },
  {
    id: "scoring",
    nav: "Scoring",
    title: "Scoring a hand",
    body: (
      <>
        <p>
          Deadwood is counted after laying off. Then one of three things has
          happened:
        </p>
        <ScoreTable
          id="hand-scores"
          caption="What a hand of gin rummy scores"
          columns={["Result", "When", "Scores"]}
          rows={HAND_SCORES}
        />
        <p>
          A tie goes to the player who didn&apos;t knock: equal deadwood is an
          undercut. And if only two cards are left in the stock after a discard
          and nobody has knocked, the hand is a draw. Nobody scores, and the
          same dealer deals again.
        </p>
      </>
    ),
  },
  {
    id: "the-game",
    nav: "The game",
    title: "Winning the game",
    body: (
      <>
        <p>
          Play a <strong>single hand</strong>, where whoever scores the hand
          wins, or the <strong>game to 100</strong>: hands go on, with the
          winner of each dealing the next, until someone reaches 100 or more.
          Then the bonuses are added:
        </p>
        <ScoreTable
          id="game-bonuses"
          caption="The bonuses at the end of a game of gin rummy"
          columns={["Bonus", "For", "Points"]}
          rows={GAME_BONUSES}
        />
        <p>The higher total after the bonuses wins the game.</p>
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
            <strong>Oklahoma gin:</strong> the upcard sets the knock limit for
            the hand (face cards 10, and an ace means gin only). If the upcard
            is a spade, the hand&apos;s score is doubled.
          </li>
          <li>
            <strong>Big gin:</strong> all eleven cards melded after your draw?
            Lay them down without discarding for 31 plus the other player&apos;s
            deadwood.
          </li>
          <li>
            <strong>25-point bonuses:</strong> gin and undercut bonuses of 25,
            in place of 20 and 10.
          </li>
          <li>
            <strong>Game target:</strong> play the game to 100, 150, or 250.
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
          The computer sees only what you could see: its own cards, the discard
          pile, and what you take and throw. No peeking and no stacked deals.
          Every shuffle is fair.
        </p>
        <p>
          The <strong>Daily Deal</strong> is one hand a day against Hazel, the
          same cards for everyone. Your score is the points you win the hand by,
          counted against you if you lose it. Match or beat Jinx&apos;s best
          from your seat for gold; win the hand for silver, and finish it for
          bronze.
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
      title="How to play gin rummy"
      intro="Gin rummy is the great two-player card game: ten cards each, a stock to draw from, and a race to meld your hand before your opponent does. Here is the whole ruleset: the deal, sets and runs, deadwood, knocking and gin, laying off, the undercut, and the game to 100."
      about={{ name: "Gin rummy" }}
      operatingSystems={GAME.operatingSystems}
      platformList={PLATFORM_LIST}
      sections={SECTIONS}
      faqs={RULES_FAQS}
      sidebarNote="Your hand sorted into melds, your deadwood counted, and every score done for you."
      shot={RULES_SHOT}
      referee={`Learning it at the table is easier with a referee. ${GAME.app.name} sorts your hand into melds, counts your deadwood, shows when you can knock, and does every count above for you.`}
      note={GAME.rules.note}
      closing={{
        heading: "Now find someone to play",
        body: `Three computer opponents on ${PLATFORM_LIST}. Online matches over Game Center on Apple devices, and SharePlay over FaceTime on iPhone, iPad, and Mac.`,
      }}
      glow={GAME.theme.glow}
    />
  );
}
