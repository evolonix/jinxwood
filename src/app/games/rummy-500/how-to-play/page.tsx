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
 * The full Rummy 500 rules for two players, as the game plays them by default:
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
          Rummy 500 is the rummy where melds go on the table as you make them
          and the whole discard pile is yours for the taking. Lay down sets and
          runs, lay off on any meld on the table, and dig into the pile for the
          cards you need. When a hand ends, your cards on the table count for
          you and the cards in your hand count against you. The first to 500
          wins.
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
          One ordinary 52-card deck, no jokers. Each player is dealt 13 cards.
          The next card is turned up to start the discard pile, and the rest of
          the deck goes face down beside it as the <strong>stock</strong>.
        </p>
        <p>
          The pile is kept <strong>spread</strong>, oldest card at one end, so
          every card in it shows. The first dealer is chosen at random, the deal
          alternates every hand, and the player who didn&apos;t deal plays
          first.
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
          Every turn has three parts: draw, then meld and lay off if you like,
          then discard one card.
        </p>
        <p>
          <strong>Draw</strong> the top card of the stock, or take any card in
          the discard pile. Take a card from the pile and every card above it
          comes too, and the card you picked must be played{" "}
          <strong>at once</strong>: it&apos;s the next card you put down, in a
          new meld or laid off on a meld on the table. The cards that came with
          it are yours to meld the same turn or keep in hand. The top card
          follows the same rule.
        </p>
        <p>
          In the app, tap a card in the pile and the table shows the cards that
          would come with it and what your pick would make, or why you
          can&apos;t take it.
        </p>
      </>
    ),
  },
  {
    id: "melds",
    nav: "Melds",
    title: "Melds",
    body: (
      <>
        <p>
          A meld is either a <strong>set</strong>, three or four cards of one
          rank, or a <strong>run</strong>, three or more cards in a row in one
          suit. Lay down as many as you like on your turn. They stay on the
          table, in front of you, and score for you.
        </p>
        <p>
          The ace is high or low: ace, two, three and queen, king, ace are both
          runs. A run never turns the corner, so king, ace, two is not one. An
          ace that could go on either end of a run from two to king goes on the
          high end.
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
          Add a single card to any meld on the table, yours or the other
          player&apos;s: the fourth card of a set, or the next card at either
          end of a run. The card stays on your side of the table and its points
          are yours. A run that has grown can grow again, by either player.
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
          The hand ends the moment a player has no cards left. A final discard
          isn&apos;t needed: you can meld or lay off your last card.
        </p>
        <p>
          If the stock runs out, the player to draw may still take from the
          pile, or stop. Stopping ends the hand, with the cards in each hand
          counted against their owner.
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
          An ace is worth 15, or 1 when it&apos;s the low card of a run below
          the two. Kings, queens and jacks are worth 10, and every other card
          its number. An ace left in your hand costs 15.
        </p>
        <p>
          When a hand ends, each player adds up the cards they put on the table
          and takes away the cards left in their hand. A hand can score below
          zero.
        </p>
        <p>
          The <strong>Game to 500</strong> goes on hand after hand until a
          player reaches 500. If both pass 500 in the same hand, the higher
          score wins, and an exact tie means another hand. A{" "}
          <strong>Single Hand</strong>, about five minutes, is scored the same
          way, and the higher score wins it; a tie is dealt again.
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
          Daily Deal, the guided first hand, and online play always use the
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
          With Free top card, the top card is free only while the stock lasts,
          and it can&apos;t be thrown straight back unless it&apos;s your last
          card. With Discard to go out, a pickup from the pile has to leave you
          a card to discard.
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
          played on the table. It never sees your hand or the stock. No peeking
          and no stacked deals. Every shuffle is fair. As at a real table, the
          cards a player took from the pile stay shown to the other player while
          they hold them.
        </p>
        <p>
          The <strong>Daily Deal</strong> is one hand a day against Hazel, the
          same cards for everyone. Your score is how much more you score than
          Hazel. Match or beat Jinx&apos;s margin from your seat for gold;
          outscore Hazel for silver, and finish the hand for bronze. Read how
          the target is set on the{" "}
          <AppLink to={route("/support")}>support page</AppLink>.
        </p>
      </>
    ),
  },
  {
    id: "strategy",
    nav: "Strategy",
    title: "Four tips for a bigger score",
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
      title="How to play Rummy 500"
      intro="Rummy 500 is the rummy where melds score as you lay them down and any card in the spread discard pile can be yours. Here is the whole ruleset for two players: the deal, sets and runs, the pile, laying off, going out, scoring, and the house rules."
      about={{ name: "Rummy 500", alternateName: "500 Rum" }}
      operatingSystems={GAME.operatingSystems}
      platformList={PLATFORM_LIST}
      sections={SECTIONS}
      faqs={RULES_FAQS}
      sidebarNote="Your hand sorted, the points on the table and in hand counted, and the pile cards you can use marked."
      referee={`Learning it at the table is easier with a referee. ${GAME.app.name} sorts your hand, counts the points on the table and in hand for both of you, and marks the pile cards you can use, with what each pickup would make.`}
      note={GAME.rules.note}
      closing={{
        heading: "Now find someone to play",
        body: `Three computer opponents on ${PLATFORM_LIST}. Online matches over Game Center on Apple devices, and SharePlay over FaceTime on iPhone, iPad, and Mac.`,
      }}
      glow={GAME.theme.glow}
    />
  );
}
