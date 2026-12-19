import { AppLink } from "../../../_components/app-link";
import {
  FactList,
  RulesPage,
  TipGrid,
  type RuleSectionContent,
} from "../../_components/rules-page";
import {
  FIRST_MELD,
  GAME,
  HOUSE_RULES,
  PLATFORM_LIST,
  RULES_FACTS,
  RULES_FAQS,
  RULES_TIPS,
} from "../_lib/content";
import { route } from "../_lib/routes";

/**
 * The full two-handed Canasta rules, as the game plays them by default: its
 * design plan's rules (sections 3 and 4), the rulings in its review packet,
 * and its in-game How to Play. If the game's rules change, this page changes
 * with it.
 */
const SECTIONS: RuleSectionContent[] = [
  {
    id: "at-a-glance",
    nav: "At a glance",
    title: "The game at a glance",
    body: (
      <>
        <p>
          Canasta is the rummy of wild cards and big piles. Meld cards of a
          rank, build seven of them into a canasta, and fight over the discard
          pile, which can bring many cards into your hand at once. Go out before
          the other player, and the cards left in their hand count against them.
          The first to 5,000 wins.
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
          Two ordinary decks and four jokers, 108 cards in all. Jokers and twos
          are <strong>wild</strong>: they stand in for a natural card in a meld.
          Threes are special too.
        </p>
        <p>
          Each player is dealt 15 cards. The next card is turned up to start the
          discard pile, and the rest is the <strong>stock</strong>. If that card
          is a wild card or a three, it&apos;s covered by the next, until a
          natural card from four up shows; a wild card or red three under it
          freezes the pile. The first dealer is chosen at random, the deal
          alternates, and the player who didn&apos;t deal plays first.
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
          Draw two cards from the stock, or take the whole discard pile. Then
          meld if you like, and end your turn by discarding one card. With one
          card left in the stock, you draw just that one.
        </p>
        <p>
          A player who isn&apos;t going out has to keep at least two cards after
          melding: one to discard and one to hold.
        </p>
      </>
    ),
  },
  {
    id: "melds",
    nav: "Melds",
    title: "Melds and canastas",
    body: (
      <>
        <p>
          A meld is three or more cards of one rank, from aces down to fours.
          Suits don&apos;t matter, and there are no runs. A meld needs at least
          two natural cards and can hold no more than three wild ones. You may
          add to your own melds at any time in your turn, but never to the other
          player&apos;s, and you can&apos;t have two melds of the same rank.
        </p>
        <p>
          A meld of seven cards is a <strong>canasta</strong>. With no wild
          cards it&apos;s natural, worth 500; with one to three, mixed, worth
          300. A wild card added to a natural canasta makes it mixed, and a
          canasta never holds more than three wild cards.
        </p>
      </>
    ),
  },
  {
    id: "first-meld",
    nav: "The first meld",
    title: "The first meld",
    body: (
      <>
        <p>
          Your first meld of each deal has to add up to a minimum, set by your
          score at the start of the deal. You can lay down more than one meld at
          once to reach it. Bonuses don&apos;t count toward it.
        </p>
        <FactList facts={FIRST_MELD} />
        <p>
          In the app, the prompt line counts the points of the cards you raise
          against your minimum.
        </p>
      </>
    ),
  },
  {
    id: "the-pile",
    nav: "The pile",
    title: "Taking the pile",
    body: (
      <>
        <p>
          Instead of drawing, you may take the <strong>whole</strong> pile. Meld
          its top card at once, with a natural pair from your hand, with one
          natural card and one wild card, or by adding it to one of your melds.
          The rest of the pile comes into your hand. The top card counts toward
          your first meld; the rest of the pile doesn&apos;t.
        </p>
        <p>
          The pile can never be taken when its top card is a wild card or a
          three, and a player holding one card may not take a pile of one card.
          The pile&apos;s cards are public: either player can look through it.
        </p>
        <p>
          The pile is <strong>frozen</strong> for both players when it holds a
          wild card or a red three, and frozen for you until you&apos;ve made
          your first meld. A frozen pile can be taken only with a natural pair
          of its top card. Throwing a wild card freezes it.
        </p>
      </>
    ),
  },
  {
    id: "threes",
    nav: "Threes",
    title: "Red and black threes",
    body: (
      <>
        <p>
          A <strong>red three</strong> goes down by itself as soon as you get
          it, and is replaced from the stock. One found in a pile you take is
          laid down with no replacement. Each is worth 100, and all four 800,
          but they count against you if you never melded.
        </p>
        <p>
          A <strong>black three</strong> on top of the pile blocks it: the next
          player can&apos;t take it. Black threes are melded only in the turn
          you go out, three or four together with no wild cards, leaving at most
          one card.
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
          Once you have two canastas, you may go out by melding all your cards,
          or melding all but one and discarding it. Going out is worth 100.
        </p>
        <p>
          Going out in one turn without having melded before is going out{" "}
          <strong>concealed</strong>, worth 200. It still needs the two canastas
          and the first meld&apos;s minimum.
        </p>
        <p>
          With the stock gone, you must take the pile if it isn&apos;t frozen
          for you and its top card goes on one of your melds; otherwise the deal
          ends. Drawing the last red three ends it too.
        </p>
      </>
    ),
  },
  {
    id: "scoring",
    nav: "Scoring",
    title: "Scoring",
    body: (
      <>
        <p>
          Jokers are worth 50, aces and twos 20, eights to kings 10, and fours
          to sevens and black threes 5.
        </p>
        <p>
          At the end of a deal, each player scores their melded cards, 500 for
          each natural canasta and 300 for each mixed one, 100 for each red
          three (800 for all four), and 100 for going out (200 if concealed).
          The cards left in your hand count against you, and so do red threes if
          you never melded.
        </p>
        <p>
          The <strong>Game to 5,000</strong> goes on deal after deal until a
          player reaches 5,000. If both pass it in the same deal, the higher
          score wins, and an exact tie means another deal. A{" "}
          <strong>Single Deal</strong> is scored the same way, and the higher
          score wins it; a tie is dealt again. A long game saves itself after
          every play, so you can stop and carry on another day.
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
          All off to start, and set before a game against the computer. The
          guided first deal and online play always use the standard rules above,
          and the Daily Deal uses them with one canasta to go out.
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
          The computer sees only what you could see: its own hand and what was
          played on the table. It never sees your hand or the stock. No peeking
          and no stacked deals. Every shuffle is fair. Jinx simply remembers
          every card.
        </p>
        <p>
          The <strong>Daily Deal</strong> is one deal a day against Hazel, the
          same cards for everyone, played to one canasta so it&apos;s shorter.
          Your score is how much more you score than Hazel. Match or beat
          Jinx&apos;s margin from your seat for gold; outscore Hazel for silver,
          and finish the deal for bronze. Read how the target is set on the{" "}
          <AppLink to={route("/support")}>support page</AppLink>.
        </p>
      </>
    ),
  },
  {
    id: "strategy",
    nav: "Strategy",
    title: "Four tips for bigger deals",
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
      title="How to play Canasta"
      intro="Canasta is the rummy of wild cards, canastas, and a discard pile worth fighting over. Here is the whole ruleset for two players: the deal, melds and canastas, the first meld, taking the pile, the threes, going out, scoring, and the house rules."
      about={{ name: "Canasta" }}
      operatingSystems={GAME.operatingSystems}
      platformList={PLATFORM_LIST}
      sections={SECTIONS}
      faqs={RULES_FAQS}
      sidebarNote="Your hand stacked by rank, the count toward your first meld kept, and every play marked legal or not."
      referee={`Learning it at the table is easier with a referee. ${GAME.app.name} stacks your hand by rank, counts toward your first meld, marks the pile frozen or blocked, and says why when a play isn't allowed.`}
      note={GAME.rules.note}
      closing={{
        heading: "Now find someone to play",
        body: `Three computer opponents on ${PLATFORM_LIST}. Online matches over Game Center on Apple devices, and SharePlay over FaceTime on iPhone, iPad, and Mac.`,
      }}
      glow={GAME.theme.glow}
    />
  );
}
