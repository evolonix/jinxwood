import { AppLink } from "../../_components/app-link";
import { Clause } from "../../_components/clause";
import { Eyebrow } from "../../_components/eyebrow";
import { usePageMeta } from "../../_lib/use-page-meta";
import { gameRoute, useGameSite } from "../_lib/game-site";

/** The facts the terms have to keep in step with the game and the stores. */
export interface KitTermsFacts {
  /** Rendered as "Last updated". Bump whenever the prose changes. */
  updated: string;
  /** Apple's standard EULA governs App Store downloads. */
  appleEulaUrl: string;
  /** Google Play's terms govern Play downloads. */
  googlePlayTermsUrl: string;
  /** The game itself, as a sentence names it: "gin rummy". */
  gameNoun: string;
  /** What kind of card game it is: "a two-player card game". */
  kind: string;
  supportEmail: string;
  privacyEmail: string;
  /**
   * What else stays free whatever the trial says, as a sentence, for a game
   * that gives more away than the Daily Deal and the guided first game. War:
   * classic War. Left out, the clause says nothing more.
   */
  alsoFree?: string;
}

/**
 * The terms of use of record for a game built on the card kit, as its privacy
 * page is the policy of record: the prose here is the published text. Every
 * kit game sells the same way (a 14-day trial, then one unlock, with the Daily
 * Deal and the guided first game free), so the words are shared and only the
 * game's name changes. Keep edits deliberate and bump the game's
 * TERMS.updated whenever the text changes.
 */
export function KitTerms({ facts }: { facts: KitTermsFacts }) {
  const site = useGameSite();
  const route = (path?: string) => gameRoute(site, path);
  usePageMeta(route("/terms"));
  return (
    <div className="px-safe-lg mx-auto max-w-3xl py-12 sm:py-16">
      <Eyebrow className="mb-3">Legal</Eyebrow>
      <h1 className="text-4xl sm:text-5xl">{site.shortName} Terms of Use</h1>
      <p className="text-parchment-muted mt-3 text-sm">
        Last updated: {facts.updated}
      </p>
      <p className="mt-8 text-lg">
        These terms cover {site.name} (&ldquo;the app&rdquo;), {facts.kind}{" "}
        developed by Evolonix LLC, doing business as Jinxwood Games (&ldquo;the
        developer&rdquo;). By downloading or playing the app, you agree to them.
      </p>

      <Clause heading="Your license">
        <p>
          The app is licensed to you, not sold. If you got it from Apple&apos;s
          App Store, your use is governed by{" "}
          <AppLink href={facts.appleEulaUrl}>
            Apple&apos;s Licensed Application End User License Agreement
          </AppLink>
          ; if you got it from Google Play, by the{" "}
          <AppLink href={facts.googlePlayTermsUrl}>
            Google Play Terms of Service
          </AppLink>
          . These terms add to those agreements, and where they disagree, the
          store&apos;s agreement wins.
        </p>
      </Clause>

      <Clause heading="Free trial and purchase">
        <p>
          The full game is free to play for 14 days from the moment you start
          the free trial. After that, a one-time in-app purchase unlocks it for
          good. There is no subscription. A match you had already started can
          always be finished, and the Daily Deal and the guided first game stay
          free either way.{facts.alsoFree && <> {facts.alsoFree}</>}
        </p>
        <p>
          Purchases are made and processed by Apple or Google; the developer
          never sees your payment details. Refunds are handled by the store
          under its own policies. On a new device, Restore Purchases brings an
          earlier purchase back when you sign in with the same store account.
        </p>
      </Clause>

      <Clause heading="Online play, leaderboards, and achievements">
        <p>
          Online matches, leaderboards, and achievements run on Apple&apos;s
          Game Center, and SharePlay runs on FaceTime. On Android, leaderboards
          and achievements run on Google Play Games. Each service has its own
          terms. The developer doesn&apos;t run these services and can&apos;t
          promise they&apos;ll always be available. Please play fairly and treat
          other players with respect.
        </p>
      </Clause>

      <Clause heading="Just a game">
        <p>
          {site.shortName} is played for fun. There is no wagering, and nothing
          in the app (points, medals, streaks, or rewards) has any cash value or
          can be exchanged for anything.
        </p>
      </Clause>

      <Clause heading="Fair use">
        <p>
          Please don&apos;t copy, modify, or redistribute the app, try to
          extract its source code, or use it in a way that breaks the law or
          interferes with other players or the services the app relies on.
        </p>
      </Clause>

      <Clause heading="Ownership">
        <p>
          The app, including its design, artwork, sounds, and code, belongs to
          the developer. The game of {facts.gameNoun} itself belongs to
          everyone.
        </p>
      </Clause>

      <Clause heading="Your privacy">
        <p>
          The app collects nothing about you. The{" "}
          <AppLink to={route("/privacy")}>privacy policy</AppLink> explains what
          is stored where, and how to delete it.
        </p>
      </Clause>

      <Clause heading="No warranty">
        <p>
          The app is provided &ldquo;as is&rdquo;. The developer works to keep
          it running well but doesn&apos;t guarantee that it will be free of
          errors or always available. To the extent the law allows, the
          developer isn&apos;t liable for any loss arising from your use of the
          app, and in any case not for more than you paid for it.
        </p>
      </Clause>

      <Clause heading="Changes">
        <p>
          The app may be updated, changed, or retired over time. If these terms
          change, the new version will be posted at this URL with a new date;
          continuing to play after that means you accept it.
        </p>
      </Clause>

      <Clause heading="Contact">
        <p>
          Questions about these terms? Email{" "}
          <AppLink href={`mailto:${facts.supportEmail}`}>
            {facts.supportEmail}
          </AppLink>
          . For privacy questions, email{" "}
          <AppLink href={`mailto:${facts.privacyEmail}`}>
            {facts.privacyEmail}
          </AppLink>
          . For help with the app itself, use the{" "}
          <AppLink to={route("/support")}>support page</AppLink>.
        </p>
      </Clause>
    </div>
  );
}
