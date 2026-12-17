import { AppLink } from "../../../_components/app-link";
import {
  FactList,
  RulesPage,
  ScoreTable,
  TipGrid,
  type RuleSectionContent,
} from "../../_components/rules-page";
import {
  GAME,
  HOUSE_RULES,
  MODES,
  PLATFORM_LIST,
  RULES_FACTS,
  RULES_FAQS,
  RULES_TIPS,
} from "../_lib/content";
import { route } from "../_lib/routes";

/**
 * The full rules of War for two players, as the game plays them by default:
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
          War is the card game most people learn first. The deck is split in
          two, both players turn their top card at the same time, and the higher
          card takes both. When the cards tie, it&apos;s war, and the winner of
          the war takes every card on the table.
        </p>
        <FactList facts={RULES_FACTS} />
      </>
    ),
  },
  {
    id: "the-cards",
    nav: "The cards",
    title: "The cards",
    body: (
      <>
        <p>
          One ordinary 52-card deck, no jokers. Aces are high: the ace beats the
          king, the king beats the queen, and so on down to the two, the lowest
          card. Suits never matter, so the seven of hearts and the seven of
          spades are a tie.
        </p>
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
          The whole deck is dealt out, one card at a time, so each player has 26
          cards in a face-down stack. Nobody looks at their cards. They are
          turned one at a time from the top.
        </p>
      </>
    ),
  },
  {
    id: "a-battle",
    nav: "A battle",
    title: "A battle",
    body: (
      <>
        <p>
          Both players turn the top card of their stack face up at the same
          time. The higher card wins the <strong>battle</strong> and takes both
          cards.
        </p>
        <p>
          In the app, one tap flips both cards and the winning card glows. Hold
          the tap to keep flipping, or turn on Autoplay and watch the battles
          roll in.
        </p>
      </>
    ),
  },
  {
    id: "war",
    nav: "War",
    title: "War",
    body: (
      <>
        <p>
          When the two cards are the same rank, it&apos;s <strong>war</strong>.
          Each player puts one card face down and one card face up. The higher
          face-up card takes every card on the table: the two that tied, the two
          face down, and the two face up.
        </p>
        <p>
          If the face-up cards tie again, it&apos;s another war, played the same
          way on top of the first, and the pot keeps growing. A double war wins
          ten cards; a triple war wins fourteen.
        </p>
        <p>
          A player down to their last card plays it face up, with no card face
          down, and can still win the war. A player with no card left to play
          loses.
        </p>
      </>
    ),
  },
  {
    id: "the-game",
    nav: "The game",
    title: "Quick War and Full War",
    body: (
      <>
        <p>
          The classic game goes on until one player has all 52 cards, which can
          take hundreds of battles. So the app offers two lengths:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Quick War:</strong> once through your stacks. The cards you
            win are set aside, and when a stack runs out, whoever holds more
            cards wins. A war left unfinished goes back to the players who put
            the cards in, and a game tied at 26 each is settled by one more
            battle.
          </li>
          <li>
            <strong>Full War:</strong> won cards are shuffled and go under your
            stack, and the game goes on until one player has all 52. If both
            players run out in the same war, the game is a draw.
          </li>
        </ul>
        <ScoreTable
          id="modes"
          caption="The games against the computer"
          columns={["Game", "What it is", "Length"]}
          rows={MODES}
        />
        <p>
          Classic War is all luck: the cards decide every battle. You still pick
          Ivy, Hazel, or Jinx to play against, but only for company. They play
          it exactly alike, and classic War is free forever.
        </p>
      </>
    ),
  },
  {
    id: "three-card-war",
    nav: "Three-Card War",
    title: "Three-Card War",
    body: (
      <>
        <p>
          A Jinxwood variant that keeps the flip and the wars and adds a choice.
          The deal is the same, 26 cards each. Then each player draws a hand of{" "}
          <strong>three</strong> from the top of their own stack.
        </p>
        <p>
          Every battle, each player chooses one card from their hand and puts it
          down face down. Both turn together, and the higher card takes both.
          Then each player draws back up to three.
        </p>
        <p>
          On a tie, each player stakes the top card of their stack face down,
          then chooses another card from their hand. Both turn together, and the
          higher card takes everything. Another tie repeats it.
        </p>
        <p>
          Won cards go face down to a pile beside your stack. In a Quick game
          the hands play out once through the deck and the cards are counted, as
          in Quick War. In a Full game, when your stack runs out, your winnings
          are shuffled into a new one, and play goes on until one player has all
          52.
        </p>
        <p>
          What you&apos;re deciding: when to spend an ace, when to throw a two
          into a battle you&apos;d lose anyway, and what the other player is
          likely holding, from the cards already seen. Both of you choose at
          once, so it&apos;s as much about reading the other side as counting.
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
          In Three-Card War the computer sees only what you could see: its own
          hand and the cards both of you have turned. It never sees your hand or
          the order of either stack. No peeking and no stacked deals. Every
          shuffle is fair.
        </p>
        <p>
          The <strong>Daily Deal</strong> is one game of Three-Card War a day
          against Hazel, the same cards for everyone. Your score is the cards
          you hold at the end, out of 52. Match or beat Jinx&apos;s best from
          your seat for gold; beat Hazel for silver, and finish the game for
          bronze. Read how the target is set on the{" "}
          <AppLink to={route("/support")}>support page</AppLink>.
        </p>
      </>
    ),
  },
  {
    id: "strategy",
    nav: "Strategy",
    title: "Four tips for Three-Card War",
    body: (
      <>
        <p>
          Classic War needs no strategy, only a steady hand on the deck. These
          are the habits that win at Three-Card War.
        </p>
        <TipGrid tips={RULES_TIPS} />
      </>
    ),
  },
];

export default function HowToPlay() {
  return (
    <RulesPage
      title="How to play War, the card game"
      intro="War is the card game everyone learns first: split the deck, turn your top cards together, and the higher card takes both. Tie, and it's war. Here is the whole ruleset: the deal, a battle, a war, Quick War and Full War, and Three-Card War, where every battle is your choice."
      about={{ name: "War (card game)" }}
      operatingSystems={GAME.operatingSystems}
      platformList={PLATFORM_LIST}
      sections={SECTIONS}
      faqs={RULES_FAQS}
      sidebarNote="Big cards, one tap to flip, the winning card lit, and every card counted for you."
      referee={`Learning it at the table is easier with a referee. ${GAME.app.name} counts every card, lights the winning card in every battle, and lays out each war's stakes beside the battle.`}
      note={GAME.rules.note}
      closing={{
        heading: "Now find someone to play",
        body: `Three computer opponents on ${PLATFORM_LIST}. Online matches over Game Center on Apple devices, and SharePlay over FaceTime on iPhone, iPad, and Mac.`,
      }}
      glow={GAME.theme.glow}
    />
  );
}
