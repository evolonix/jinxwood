import { AppLink } from "../../_components/app-link";
import { Button } from "../../_components/button";
import { Eyebrow } from "../../_components/eyebrow";
import { usePageMeta } from "../../_lib/use-page-meta";
import {
  appStoreUrl,
  gameAsset,
  gameRoute,
  useGameSite,
  type GameSite,
} from "../_lib/game-site";
import type { KitGame } from "../_lib/kit-game";
import type { Badge, Platform, PlatformIcon } from "../_lib/types";
import { Card } from "./card";
import { DeviceFrame } from "./device-frame";
import { FeatureCard } from "./feature-card";
import {
  AndroidIcon,
  AndroidTVIcon,
  AppleTVIcon,
  ChromebookIcon,
  IPadIcon,
  IPhoneIcon,
  MacIcon,
} from "./icons";
import { ScreenshotGallery } from "./screenshot-gallery";
import { StickyGetBar } from "./sticky-get-bar";
import { StoreBadges } from "./store-badges";

const PLATFORM_ICONS: Record<
  PlatformIcon,
  (props: { className?: string }) => React.ReactNode
> = {
  iphone: IPhoneIcon,
  ipad: IPadIcon,
  mac: MacIcon,
  appletv: AppleTVIcon,
  android: AndroidIcon,
  chromebook: ChromebookIcon,
  androidtv: AndroidTVIcon,
};

// Tells a crawler what the page is about in its own vocabulary: an app, on
// these platforms. The store URL joins once a listing is live, and the price is
// left to the stores, which show it in the visitor's own currency.
function schema(game: KitGame, site: GameSite) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: game.app.name,
      description: game.app.subtitle,
      applicationCategory: "GameApplication",
      applicationSubCategory: "Card Game",
      operatingSystem: game.operatingSystems,
      softwareVersion: game.app.version,
      ...(site.appStore.live
        ? { installUrl: appStoreUrl(site) }
        : site.googlePlay.live
          ? { installUrl: site.googlePlay.url }
          : {}),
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
    },
  ];
}

/**
 * The home page of a game built on the Jinxwood card kit, laid out as
 * Pinochle's is: the pitch, the features, the screenshots, the questions
 * before a download, the rules in brief, the achievements, and a last call.
 * Everything it says comes from the game's own content.ts.
 */
export function KitHome({ game }: { game: KitGame }) {
  const site = useGameSite();
  const route = (path?: string) => gameRoute(site, path);
  usePageMeta(route(), { jsonLd: schema(game, site) });
  const { app, hero, theme, screenshots, rules, achievements } = game;
  return (
    <>
      {/* Hero, in the game's own colors: its table's felt fading into its
          dark ground, as on its store screenshots. On that ground the text
          stays parchment, not the muted tone, to keep its contrast. */}
      <section
        id="top"
        className={`border-night-line relative isolate overflow-hidden border-b bg-linear-to-br ${theme.hero}`}
      >
        <div
          aria-hidden
          className="glow text-ember/10 pointer-events-none absolute top-1/4 -right-24 -z-10 h-96 w-96"
        />
        <div
          aria-hidden
          className={`glow pointer-events-none absolute -bottom-40 -left-24 -z-10 h-96 w-96 ${theme.glow}`}
        />
        <div className="px-safe-lg relative mx-auto grid max-w-6xl items-center gap-12 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-4">
              <img
                src={gameAsset(site, "img/app-icon.webp")}
                alt={`${app.shortName} app icon`}
                className="h-16 w-16 rounded-[22%] shadow-lg ring-1 ring-white/10"
              />
              <div>
                <p className="font-display text-xl font-semibold">{app.name}</p>
                <p className="text-parchment text-xs font-semibold tracking-[0.18em] uppercase">
                  {app.category}
                </p>
              </div>
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl">{hero.headline}</h1>
            <p className="text-parchment mt-4 max-w-xl text-lg sm:text-xl">
              {hero.subhead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <StoreBadges />
            </div>

            <ul className="text-parchment mt-6 flex flex-col gap-2 text-sm font-medium sm:text-base">
              {hero.trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <svg
                    aria-hidden
                    viewBox="0 0 20 20"
                    className="text-ember h-5 w-5 flex-none"
                    fill="currentColor"
                  >
                    <path d="M8.1 13.6 4.5 10l-1.4 1.4 5 5 9-9-1.4-1.4z" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>

            <PlatformPills
              platforms={game.platforms}
              className="mt-8"
              pillClassName="border-parchment/30 text-parchment"
            />
          </div>

          {screenshots ? (
            <div className="lg:pl-6">
              <DeviceFrame
                shot={screenshots.hero}
                showLabel={false}
                loading="eager"
              />
            </div>
          ) : (
            // Until the game has screenshots, its icon fills the hero's other
            // half on a wide screen. A phone has the small one above.
            <div className="hidden justify-center lg:flex">
              <img
                src={gameAsset(site, "img/app-icon.webp")}
                alt=""
                width={512}
                height={512}
                className="w-80 rounded-[22%] shadow-2xl ring-1 ring-white/10"
              />
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="px-safe-lg mx-auto max-w-6xl py-16 sm:py-20">
        <div id="features" className="scroll-mt-24">
          <Eyebrow className="mb-3">Features</Eyebrow>
          <h2 className="text-3xl sm:text-4xl">{game.features.heading}</h2>
          <p className="text-parchment-muted mt-4 max-w-2xl text-lg">
            {game.features.intro}
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {game.features.items.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </section>

      {/* Screenshots, once the game has them */}
      {screenshots && (
        <section
          id="screenshots"
          className="border-night-line bg-night-deep border-t"
        >
          <div className="px-safe-lg mx-auto max-w-6xl py-16 sm:py-20">
            <Eyebrow className="mb-3">Screenshots</Eyebrow>
            <h2 className="text-3xl sm:text-4xl">{screenshots.heading}</h2>
            <p className="text-parchment-muted mt-4 max-w-2xl text-lg">
              {screenshots.intro} Pick a device to take a look.
            </p>
            <div className="mt-10">
              <ScreenshotGallery
                shots={screenshots.shots}
                devices={screenshots.devices}
              />
            </div>
          </div>
        </section>
      )}

      {/* Before you download: the questions that stop a visitor short of the
          badge, answered where they'd ask them. */}
      <section id="faq" className="border-night-line scroll-mt-24 border-t">
        <div className="px-safe-lg mx-auto max-w-6xl py-16 sm:py-20">
          <Eyebrow className="mb-3">Before you download</Eyebrow>
          <h2 className="text-3xl sm:text-4xl">Good questions</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {game.faqs.map((faq) => (
              <Card key={faq.question}>
                <h3 className="text-parchment text-base font-semibold">
                  {faq.question}
                </h3>
                <p className="text-parchment-muted mt-2 text-sm">
                  {faq.answer}
                  {faq.link && (
                    <>
                      {" "}
                      {faq.link.href.startsWith("/") ? (
                        <AppLink to={route(faq.link.href)}>
                          {faq.link.label}
                        </AppLink>
                      ) : (
                        <AppLink href={faq.link.href}>{faq.link.label}</AppLink>
                      )}
                    </>
                  )}
                </p>
              </Card>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <StoreBadges />
            <p className="text-parchment-muted text-sm">
              {hero.trust[0]} · {hero.trust[1]}
            </p>
          </div>
        </div>
      </section>

      {/* How to play */}
      <section
        id="how-to-play"
        className="border-night-line bg-night-deep border-t"
      >
        <div className="px-safe-lg mx-auto max-w-6xl py-16 sm:py-20">
          <Eyebrow className="mb-3">How to play</Eyebrow>
          <h2 className="text-3xl sm:text-4xl">{rules.heading}</h2>
          <p className="text-parchment-muted mt-4 max-w-2xl text-lg">
            {rules.intro} The app teaches the rest as you go, and the{" "}
            <AppLink to={route("/how-to-play")}>{rules.linkText}</AppLink> are
            written out in full.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <ol className="space-y-6">
              {rules.steps.map((rule, i) => (
                <li key={rule.heading} className="flex gap-4">
                  <span className="text-ember bg-ember/10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-parchment font-semibold">
                      {rule.heading}
                    </h3>
                    <p className="text-parchment-muted mt-1 text-sm">
                      {rule.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="space-y-6">
              <Card>
                <h3 className="text-parchment text-lg font-semibold">
                  {rules.table.title}
                </h3>
                <dl className="divide-night-line mt-4 divide-y">
                  {rules.table.rows.map((row) => (
                    <div
                      key={row.name}
                      className="flex items-baseline justify-between gap-4 py-2"
                    >
                      <dt>
                        <span className="text-parchment font-medium">
                          {row.name}
                        </span>{" "}
                        <span className="text-parchment-muted text-sm">
                          {row.detail}
                        </span>
                      </dt>
                      <dd className="text-ember shrink-0 text-right font-semibold tabular-nums">
                        {row.points}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
              {screenshots && <DeviceFrame shot={screenshots.rules} />}
            </div>
          </div>

          <div className="mt-10">
            <Button to={route("/how-to-play")}>Read the complete rules</Button>
          </div>

          <p className="text-parchment-muted mt-10 max-w-2xl text-xs">
            {rules.note}
          </p>
        </div>
      </section>

      {/* Achievements & leaderboards */}
      <section className="px-safe-lg mx-auto max-w-6xl py-16 sm:py-20">
        <div id="achievements" className="scroll-mt-24">
          <Eyebrow className="mb-3">Game Center & Google Play Games</Eyebrow>
          <h2 className="text-3xl sm:text-4xl">{achievements.heading}</h2>
          <p className="text-parchment-muted mt-4 max-w-2xl text-lg">
            {achievements.intro}
          </p>
        </div>

        <BadgeGrid badges={achievements.items} />

        <h3 className="text-parchment mt-14 text-lg font-semibold">
          Leaderboards
        </h3>
        <BadgeGrid badges={achievements.leaderboards} />
      </section>

      {/* Final call */}
      <section className="border-night-line bg-night-deep relative isolate overflow-hidden border-t">
        <div
          aria-hidden
          className={`glow pointer-events-none absolute top-1/2 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 ${theme.glow}`}
        />
        <div className="px-safe-lg relative mx-auto flex max-w-3xl flex-col items-center py-20 text-center sm:py-24">
          <h2 className="text-3xl sm:text-4xl">{app.tagline}</h2>
          <p className="text-parchment-muted mt-3 text-lg">{app.closer}</p>
          <div className="mt-8">
            <StoreBadges />
          </div>
          <PlatformPills
            platforms={game.platforms}
            className="mt-8 justify-center"
            pillClassName="border-night-line text-parchment-muted"
          />
        </div>
      </section>
      <StickyGetBar watchId="top" />
    </>
  );
}

function PlatformPills({
  platforms,
  className,
  pillClassName,
}: {
  platforms: readonly Platform[];
  className: string;
  pillClassName: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {platforms.map((p) => {
        const Icon = PLATFORM_ICONS[p.icon];
        return (
          <li
            key={p.name}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm ${pillClassName}`}
          >
            <Icon className="h-4 w-4" />
            {p.name}
          </li>
        );
      })}
    </ul>
  );
}

function BadgeGrid({ badges }: { badges: readonly Badge[] }) {
  const site = useGameSite();
  return (
    <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
      {badges.map((badge) => (
        <li key={badge.file} className="flex flex-col items-center gap-2">
          <img
            src={gameAsset(site, `img/gc/${badge.file}.webp`)}
            alt={`${badge.name}: card artwork`}
            loading="lazy"
            decoding="async"
            className="ring-night-line aspect-square w-full rounded-2xl object-cover ring-1"
          />
          <span className="text-parchment-muted text-center text-sm font-medium">
            {badge.name}
          </span>
        </li>
      ))}
    </ul>
  );
}
