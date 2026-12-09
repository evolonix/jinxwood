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
  RULES_FACTS,
  RULES_FAQS,
  RULES_SHOT,
  RULES_TIPS,
} from "../_lib/content";

/**
 * The full Crazy Eights rules for two players, as the game plays them by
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
          Crazy Eights is a card game for two in which the first player to empty
          their hand wins. Each turn you put down a card that matches the one on
          top of the pile, by suit or by rank. The four eights are wild, and
          whatever your opponent is left holding when you go out scores for you.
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
          One ordinary 52-card deck, no jokers. The first dealer is chosen at
          random, and after that the deal alternates. Each player gets{" "}
          <strong>five cards</strong>. The rest of the deck is the{" "}
          <strong>stock</strong>, and its top card is turned face up to start
          the pile.
        </p>
        <p>
          If that first card is an eight, it goes back into the middle of the
          stock and the next one is turned. The player who didn&apos;t deal goes
          first.
        </p>
      </>
    ),
  },
  {
    id: "a-turn",
    nav: "A turn",
    title: "A turn: match the suit or the rank",
    body: (
      <>
        <p>
          Put down one card that <strong>fits</strong>: a card that matches the
          top card of the pile in <strong>suit</strong> or in{" "}
          <strong>rank</strong>. On the seven of hearts, any heart or any seven
          will do. An <AppLink href="#eights">eight</AppLink> fits on anything.
        </p>
        <p>
          The game sorts your hand by suit and dims the cards that don&apos;t
          fit, so you can see your plays at a glance.
        </p>
      </>
    ),
  },
  {
    id: "nothing-fits",
    nav: "Nothing fits",
    title: "When nothing fits",
    body: (
      <>
        <p>
          Only then, draw from the stock, one card at a time, until you draw a
          card that fits, and play it. Once the stock is gone and nothing fits,
          you pass.
        </p>
        <p>
          The stock is never refilled from the pile, so late in a hand it pays
          to count what has been played.
        </p>
      </>
    ),
  },
  {
    id: "eights",
    nav: "Eights",
    title: "Eights are wild",
    body: (
      <>
        <p>
          An eight goes on any card. When you play one, you{" "}
          <strong>name the suit</strong> to follow, any of the four, its own
          included, and a marker beside the pile shows it until a card covers
          it.
        </p>
        <p>
          The next player must then play the named suit or another eight. With
          hearts named on the eight of diamonds, any heart fits, and so does
          another eight, but a diamond doesn&apos;t.
        </p>
        <p>You may go out on an eight. It names nothing: the hand is over.</p>
      </>
    ),
  },
  {
    id: "going-out",
    nav: "Going out",
    title: "Going out and scoring",
    body: (
      <>
        <p>
          Play your last card and you win the hand. You score the cards left in
          your opponent&apos;s hand:
        </p>
        <ScoreTable
          id="card-values"
          caption="What the cards left in a hand score"
          columns={["Card", "Scores", "Points"]}
          rows={CARD_VALUES}
        />
        <p>
          An eight caught in hand is the costliest card in the game, which is
          why the stronger players save theirs for when nothing else fits.
        </p>
      </>
    ),
  },
  {
    id: "blocked",
    nav: "A blocked hand",
    title: "A blocked hand",
    body: (
      <p>
        If the stock is gone and neither player can play, the hand ends there.
        Both hands are counted, and the player with the lower count scores the
        difference. Equal counts score nothing.
      </p>
    ),
  },
  {
    id: "the-game",
    nav: "The game",
    title: "Winning the game",
    body: (
      <p>
        Play a <strong>single hand</strong>, which whoever goes out (or holds
        less in a block) wins, or the <strong>game to 100</strong>: hands go on,
        the deal alternating, until a player reaches 100.
      </p>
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
            <strong>Seven-card hands:</strong> deal seven cards each instead of
            five, a longer hand, as many two-player tables play it.
          </li>
          <li>
            <strong>Draw one:</strong> nothing fits? Draw one card; if it
            doesn&apos;t fit, the turn passes.
          </li>
          <li>
            <strong>Draw twos:</strong> a two makes the other player draw two
            and lose the turn, unless they answer with a two, which sends four
            back. Only a two answers a two.
          </li>
          <li>
            <strong>Queens skip:</strong> a queen skips the other player, so you
            play again.
          </li>
          <li>
            <strong>Draw by choice:</strong> draw even when a card fits, to save
            it for later.
          </li>
          <li>
            <strong>Game target:</strong> play the game to 100, 150, or 250.
          </li>
        </ul>
        <p>
          Going out on a two or a queen ends the hand at once: nobody draws and
          nobody is skipped.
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
          The computer sees only what you could see: its own cards, the pile,
          and what you draw. No peeking and no stacked deals. Every shuffle is
          fair.
        </p>
        <p>
          The <strong>Daily Deal</strong> is one hand a day against Hazel, the
          same cards for everyone. Your score is the points you win the hand by.
          Match or beat Jinx&apos;s best from your seat for gold; win the hand
          for silver, and finish it for bronze.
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
          The rules fit on a postcard. These are the habits that make the
          difference once you know them.
        </p>
        <TipGrid tips={RULES_TIPS} />
      </>
    ),
  },
];

export default function HowToPlay() {
  return (
    <RulesPage
      title="How to play Crazy Eights"
      intro="Crazy Eights is the card game nearly everyone already knows: match the suit or the rank, play an eight to change the suit, and be the first to empty your hand. Here is the whole ruleset for two players: the deal, what fits, wild eights, drawing, going out, scoring, and the game to 100."
      about={{ name: "Crazy Eights" }}
      operatingSystems={GAME.operatingSystems}
      platformList={PLATFORM_LIST}
      sections={SECTIONS}
      faqs={RULES_FAQS}
      sidebarNote="Cards that don't fit dimmed, the suit in play always marked, and every score done for you."
      shot={RULES_SHOT}
      referee={`Learning it at the table is easier with a referee. ${GAME.app.name} dims the cards that don't fit, marks the suit an eight names, and does every count above for you.`}
      note={GAME.rules.note}
      closing={{
        heading: "Now find someone to play",
        body: `Three computer opponents on ${PLATFORM_LIST}. Online matches over Game Center on Apple devices, and SharePlay over FaceTime on iPhone, iPad, and Mac.`,
      }}
      glow={GAME.theme.glow}
    />
  );
}
