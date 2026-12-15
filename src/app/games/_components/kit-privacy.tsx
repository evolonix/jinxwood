import { useEffect } from "react";
import { useLocation } from "react-router";
import { AppLink } from "../../_components/app-link";
import { Clause } from "../../_components/clause";
import { Eyebrow } from "../../_components/eyebrow";
import { usePageMeta } from "../../_lib/use-page-meta";
import { gameRoute, useGameSite } from "../_lib/game-site";

/** The facts a privacy policy has to keep in step with the game. */
export interface KitPrivacyFacts {
  /** Rendered as "Last updated". Bump whenever the prose changes. */
  updated: string;
  /** Apple governs Game Center and SharePlay data under its own policy. */
  applePolicyUrl: string;
  /** Google governs Play Billing, Play Games and Block Store data (Android). */
  googlePolicyUrl: string;
  /** The privacy address given in the policy and the store listings. */
  contactEmail: string;
}

/**
 * The privacy policy of record for a game built on the card kit: the URL given
 * to both stores, so the prose here is the published policy. Every kit game
 * keeps the same promise (nothing collected; Game Center, Google Play Games,
 * SharePlay and the reminder all stay with Apple, Google or the device; the
 * one request of the kit's own reads the public /catalog/v1.json), so
 * the words are shared and only the game's name changes. Keep edits
 * deliberate and bump the game's PRIVACY.updated whenever the text changes.
 */
export function KitPrivacy({ facts }: { facts: KitPrivacyFacts }) {
  const site = useGameSite();
  const route = (path?: string) => gameRoute(site, path);
  usePageMeta(route("/privacy"));
  // A link straight to a section (Google Play's data-deletion link points at
  // #delete-your-data) arrives before the page has rendered, so the browser
  // can't find the anchor itself: scroll to it once it exists.
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <div className="px-safe-lg mx-auto max-w-3xl py-12 sm:py-16">
      <Eyebrow className="mb-3">Legal</Eyebrow>
      <h1 className="text-4xl sm:text-5xl">{site.shortName} Privacy Policy</h1>
      <p className="text-parchment-muted mt-3 text-sm">
        Last updated: {facts.updated}
      </p>
      <p className="mt-8 text-lg">
        {site.name} (&ldquo;the app&rdquo;) is a card game for iPhone, iPad,
        Mac, Apple TV, and Android, developed by Evolonix LLC, doing business as
        Jinxwood Games.
      </p>

      <Clause heading="Data collection">
        <p>
          The app does not collect or store any personal data, and sends none to
          the developer. There are no accounts, no analytics, no advertising,
          and no tracking of any kind. Your match progress and settings are
          stored only on your device. Scores and achievements you earn through
          Game Center are kept by Apple, and through Google Play Games by
          Google.
        </p>
      </Clause>

      <Clause heading="Game Center">
        <p>
          Online multiplayer, leaderboards, and achievements are provided by
          Apple&apos;s Game Center service. When you use these features, your
          Game Center identity and gameplay results are handled directly by
          Apple under{" "}
          <AppLink href={facts.applePolicyUrl}>
            Apple&apos;s own privacy policy
          </AppLink>
          . The developer does not receive, collect, or store any of this
          information.
        </p>
      </Clause>

      <Clause heading="Google Play (Android)">
        <p>
          On Android, purchases go through Google Play Billing, and leaderboards
          and achievements through Google Play Games if you sign in to it. The
          date your free trial started is kept in Google&apos;s Block Store,
          tied to your Google Account, so reinstalling doesn&apos;t reset it.
          All of this is handled by Google under{" "}
          <AppLink href={facts.googlePolicyUrl}>
            Google&apos;s own privacy policy
          </AppLink>
          ; the developer does not receive, collect, or store any of it.
        </p>
      </Clause>

      <Clause heading="SharePlay">
        <p>
          Joining a match over FaceTime uses Apple&apos;s SharePlay. Session
          data is exchanged directly between participants&apos; devices through
          Apple&apos;s Group Activities service; the developer does not receive
          or store any of it.
        </p>
      </Clause>

      <Clause heading="Reminders">
        <p>
          If you turn on the optional daily reminder, the app schedules it as a
          local notification on your device, at the time of day you usually
          play. It is not a push notification: nothing is sent to the developer
          or to any server, and you can turn it off in the app&apos;s Settings
          or in your device&apos;s notification settings at any time.
        </p>
      </Clause>

      <Clause heading="Our other games">
        <p>
          To show which of our other games you can download, the app may check a
          short public list of Jinxwood games at jinxwood.com when it opens, at
          most once every six hours. The request sends nothing about you or how
          you play, and the app works the same without it. Like any website,
          jinxwood.com is served by its host, GitHub Pages, which receives your
          device&apos;s IP address with the request and handles it under{" "}
          <AppLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            GitHub&apos;s privacy statement
          </AppLink>
          . We do not receive or have access to that information.
        </p>
      </Clause>

      <Clause heading="Deleting your data" id="delete-your-data">
        <p>
          {site.name} has no accounts and sends nothing about you to the
          developer, so the developer holds no data about you to delete. What
          the app saves lives in these places, and you can remove each one
          yourself:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>On your device:</strong> your matches, stats, streaks, and
            settings. Deleting the app removes them for good (on Android you can
            also clear its storage in Settings › Apps › {site.shortName} ›
            Storage).
          </li>
          <li>
            <strong>Game Center (Apple devices):</strong> your scores and
            achievements are kept by Apple with your Apple Account. To have them
            deleted, use{" "}
            <AppLink href="https://privacy.apple.com/">
              Apple&apos;s Data and Privacy page
            </AppLink>
            .
          </li>
          <li>
            <strong>Google Play Games (Android):</strong> if you signed in to
            Google Play Games, your achievements, scores, and player profile for
            this game are kept by Google. To delete them, open the Google Play
            Games app, tap your profile, then Settings › Delete Play Games
            account &amp; data, and under &ldquo;Delete individual game
            data&rdquo; choose {site.name} and Delete. Deleting your whole Play
            Games profile removes this game&apos;s data along with the rest.
          </li>
        </ul>
        <p>
          On Android, the date your free trial started is kept by Google with
          your Google Account so that reinstalling the app doesn&apos;t restart
          the trial; it contains no other information. Anonymous diagnostics
          gathered by Google Play Games and the Unity game engine aren&apos;t
          linked to you. Questions about deleting your data? Email{" "}
          <AppLink href={`mailto:${facts.contactEmail}`}>
            {facts.contactEmail}
          </AppLink>
          .
        </p>
      </Clause>

      <Clause heading="Children's privacy">
        <p>The app does not collect data from anyone, including children.</p>
      </Clause>

      <Clause heading="Changes">
        <p>
          If this policy ever changes, the updated version will be posted at
          this URL with a new date.
        </p>
      </Clause>

      <Clause heading="Contact">
        <p>
          Questions? Email{" "}
          <AppLink href={`mailto:${facts.contactEmail}`}>
            {facts.contactEmail}
          </AppLink>
          . For help with the app itself, use the{" "}
          <AppLink to={route("/support")}>support page</AppLink>.
        </p>
      </Clause>
    </div>
  );
}
