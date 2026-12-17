import type { ReactNode } from "react";
import { AppLink } from "../../_components/app-link";
import { Eyebrow } from "../../_components/eyebrow";
import { canonicalUrl, PAGES } from "../../_lib/seo";
import { usePageMeta } from "../../_lib/use-page-meta";
import { gameAsset, gameRoute, useGameSite } from "../_lib/game-site";
import type { Faq, Shot } from "../_lib/types";
import { useActiveSection } from "../_lib/use-active-section";
import { Card } from "./card";
import { DeviceFrame } from "./device-frame";
import { StoreBadges } from "./store-badges";

export interface RuleSectionContent {
  id: string;
  /** Its name in the contents list. */
  nav: string;
  /** Its heading. */
  title: string;
  body: ReactNode;
}

interface RulesPageProps {
  /** The page's heading: "How to play gin rummy". */
  title: string;
  /** The paragraph under it. */
  intro: string;
  /** What the rules are of, for search engines. */
  about: { name: string; alternateName?: string };
  /** The game's devices as search engines name them. */
  operatingSystems: string;
  /** The game's devices as a sentence says them. */
  platformList: string;
  /** In order. A Questions section from `faqs` follows the last. */
  sections: readonly RuleSectionContent[];
  faqs: readonly Faq[];
  /** What the app does for a player at the table, in the sidebar. */
  sidebarNote: string;
  /**
   * The screenshot after the rules; left out while the game has none. The
   * referee line says what the app does for a learner.
   */
  shot?: Shot;
  referee: string;
  /** Which rules these are: the small print at the end. */
  note: string;
  /** The closing band. */
  closing: { heading: string; body: string };
  /** A glow in the game's own color (its KitGame theme). */
  glow: string;
}

/**
 * The full rules of a game built on the card kit, laid out as Pinochle's
 * rules page is: an intro with the download, a contents list that follows the
 * reader, the rules in numbered sections, questions, and a last call. The
 * prose lives in the game's own how-to-play/page.tsx, which passes it in.
 */
export function RulesPage({
  title,
  intro,
  about,
  operatingSystems,
  platformList,
  sections: ruleSections,
  faqs,
  sidebarNote,
  shot,
  referee,
  note,
  closing,
  glow,
}: RulesPageProps) {
  const site = useGameSite();
  const route = (path?: string) => gameRoute(site, path);
  const path = route("/how-to-play");
  const sections = [
    ...ruleSections,
    {
      id: "faq",
      nav: "Questions",
      title: "Frequently asked questions",
      body: (
        <dl className="divide-night-line divide-y">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-5 first:pt-0 last:pb-0">
              <dt className="text-parchment text-base font-semibold">
                {faq.question}
              </dt>
              <dd className="text-parchment-muted mt-2">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      ),
    },
  ];

  // schema.org description of the page: the rules of a named game, by a named
  // author, alongside a specific app, with its questions and answers.
  usePageMeta(path, {
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: PAGES[path].title,
        description: PAGES[path].description,
        mainEntityOfPage: canonicalUrl(path),
        inLanguage: "en",
        author: {
          "@type": "Organization",
          name: "Jinxwood Games",
          legalName: "Evolonix LLC",
        },
        publisher: {
          "@type": "Organization",
          name: "Jinxwood Games",
          legalName: "Evolonix LLC",
        },
        about: { "@type": "Thing", ...about },
        mentions: {
          "@type": "SoftwareApplication",
          name: site.name,
          applicationCategory: "GameApplication",
          operatingSystem: operatingSystems,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  });
  const active = useActiveSection(sections.map((s) => `#${s.id}`));

  return (
    <>
      {/* Intro, with the download above the fold for a reader who arrived
          from search. It starts on the page color so it meets the
          navigation above without a seam. */}
      <section className="border-night-line from-night to-night-deep relative isolate overflow-hidden border-b bg-linear-to-b">
        <div
          aria-hidden
          className={`glow pointer-events-none absolute top-1/4 -right-24 -z-10 h-96 w-96 ${glow}`}
        />
        <div className="px-safe-lg relative mx-auto max-w-6xl py-16 sm:py-20">
          <Eyebrow>The complete rules</Eyebrow>
          <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">{title}</h1>
          <p className="text-parchment-muted mt-5 max-w-2xl text-lg">{intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <StoreBadges page="learn" />
            <p className="text-parchment-muted max-w-xs text-sm">
              Let {site.shortName} deal, score, and enforce every rule below on{" "}
              {platformList}.
            </p>
          </div>
        </div>
      </section>

      <div className="px-safe-lg mx-auto max-w-6xl py-12 sm:py-16">
        {/* minmax(0, 1fr) at every width: a plain single column would grow to
            fit its widest table and push the text past the page's gutter. */}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          {/* The contents list is a sidebar. Below desktop width there is no
              side to put it on, so it is left out. */}
          <aside className="hidden lg:sticky lg:top-[calc(var(--header-h)+var(--subnav-h)+1.5rem)] lg:block lg:self-start">
            <nav aria-labelledby="toc-heading">
              <Eyebrow as="h2" id="toc-heading" className="mb-3">
                On this page
              </Eyebrow>
              <ol className="space-y-1 text-sm">
                {sections.map((s) => {
                  const isActive = active === `#${s.id}`;
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className={
                          isActive
                            ? "text-ember bg-ember/10 block rounded-md px-3 py-1.5 font-semibold"
                            : "hover:text-ember text-parchment-muted hover:bg-night-line block rounded-md px-3 py-1.5 transition-colors"
                        }
                      >
                        {s.nav}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <Card className="mt-8">
              <img
                src={gameAsset(site, "img/app-icon.webp")}
                alt=""
                aria-hidden="true"
                className="h-12 w-12 rounded-[22%] ring-1 ring-white/10"
              />
              <p className="text-parchment mt-3 text-sm font-semibold">
                Play it on your phone, tablet, computer, or TV
              </p>
              <p className="text-parchment-muted mt-1 text-sm">{sidebarNote}</p>
              <StoreBadges page="learn" className="mt-4 origin-left scale-90" />
            </Card>
          </aside>

          <article className="max-w-3xl">
            {sections.map((s) => (
              <RuleSection key={s.id} id={s.id} title={s.title}>
                {s.body}
              </RuleSection>
            ))}

            <div className="border-night-line mt-14 border-t pt-8">
              {shot && <DeviceFrame shot={shot} />}
              <p
                className={`text-parchment-muted text-sm ${shot ? "mt-4" : ""}`}
              >
                {referee}{" "}
                <AppLink to={{ pathname: route(), hash: "#features" }}>
                  See what else it does
                </AppLink>{" "}
                or ask a rules question on the{" "}
                <AppLink to={route("/support")}>support page</AppLink>.
              </p>
              <p className="text-parchment-muted mt-6 text-xs">{note}</p>
            </div>
          </article>
        </div>
      </div>

      {/* Closing call, for readers who scrolled the whole ruleset and are the
          likeliest to install. */}
      <section className="border-night-line bg-night-deep relative isolate overflow-hidden border-t">
        <div
          aria-hidden
          className={`glow pointer-events-none absolute top-1/2 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 ${glow}`}
        />
        <div className="px-safe-lg relative mx-auto flex max-w-3xl flex-col items-center py-16 text-center sm:py-20">
          <h2 className="text-3xl sm:text-4xl">{closing.heading}</h2>
          <p className="text-parchment-muted mt-3 text-lg">{closing.body}</p>
          <div className="mt-8">
            <StoreBadges page="learn" />
          </div>
        </div>
      </section>
    </>
  );
}

/** One numbered rule section: an <h2> anchor plus its prose. */
function RuleSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-night-line mt-12 scroll-mt-24 border-t pt-10 first:mt-0 first:border-t-0 first:pt-0"
    >
      <h2 id={`${id}-heading`} className="text-2xl sm:text-3xl">
        {title}
      </h2>
      <div className="text-parchment-muted mt-4 space-y-4">{children}</div>
    </section>
  );
}

/** A table of what a game's cards or hands score, with a hidden caption. */
export function ScoreTable({
  id,
  caption,
  columns,
  rows,
}: {
  id: string;
  caption: string;
  columns: readonly [string, string, string];
  rows: readonly (readonly [string, string, string])[];
}) {
  return (
    // Focusable and named, so a keyboard can scroll it sideways when it is
    // wider than the screen.
    <div
      role="region"
      aria-labelledby={`${id}-caption`}
      tabIndex={0}
      className="ring-night-line mt-6 overflow-x-auto rounded-2xl ring-1"
    >
      <table className="w-full min-w-72 border-collapse text-left text-sm">
        <caption id={`${id}-caption`} className="sr-only">
          {caption}
        </caption>
        <thead>
          <tr className="bg-night-raised">
            <th scope="col" className="text-parchment px-4 py-3 font-semibold">
              {columns[0]}
            </th>
            <th scope="col" className="text-parchment px-4 py-3 font-semibold">
              {columns[1]}
            </th>
            <th
              scope="col"
              className="text-parchment px-4 py-3 text-right font-semibold"
            >
              {columns[2]}
            </th>
          </tr>
        </thead>
        <tbody className="divide-night-line border-night-line divide-y border-t">
          {rows.map(([name, detail, points]) => (
            <tr key={name}>
              <th
                scope="row"
                className="text-parchment px-4 py-3 align-top font-medium"
              >
                {name}
              </th>
              <td className="text-parchment-muted px-4 py-3 align-top">
                {detail}
              </td>
              <td className="text-ember px-4 py-3 text-right align-top font-semibold tabular-nums">
                {points}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The at-a-glance facts: a term and its value, two to a row. */
export function FactList({
  facts,
}: {
  facts: readonly { term: string; value: string }[];
}) {
  return (
    <dl className="bg-night-raised ring-night-line mt-6 grid gap-x-8 gap-y-3 rounded-2xl p-6 ring-1 sm:grid-cols-2">
      {facts.map((fact) => (
        <div key={fact.term}>
          <dt className="text-parchment-muted text-xs font-semibold tracking-[0.14em] uppercase">
            {fact.term}
          </dt>
          <dd className="text-parchment mt-0.5 text-sm">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Strategy tips as a grid of cards. */
export function TipGrid({
  tips,
}: {
  tips: readonly { heading: string; body: string }[];
}) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {tips.map((tip) => (
        <Card key={tip.heading}>
          <h3 className="text-parchment text-base font-semibold">
            {tip.heading}
          </h3>
          <p className="text-parchment-muted mt-2 text-sm">{tip.body}</p>
        </Card>
      ))}
    </div>
  );
}
