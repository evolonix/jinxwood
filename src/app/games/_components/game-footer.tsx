import { AppLink } from "../../_components/app-link";
import { gameFooterId, gameRoute, useGameSite } from "../_lib/game-site";

/**
 * The game's own closing band, above the site footer on every page of the
 * game: what the game promises, and its rules, support and policy pages. Its
 * id is what the phone's download bar watches, to get out of the way.
 */
export function GameFooter() {
  const site = useGameSite();
  const route = (path?: string) => gameRoute(site, path);
  return (
    <aside
      id={gameFooterId(site)}
      aria-label={`About ${site.shortName}`}
      className="border-night-line bg-night-deep border-t"
    >
      <div className="px-safe-lg mx-auto flex max-w-6xl flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="text-parchment-muted flex flex-col gap-1">
          <p>
            {site.name}. No ads &middot; no tracking &middot; nothing collected.
          </p>
          <p className="text-xs">{site.footerNote}</p>
        </div>
        <nav
          aria-label={`${site.shortName} pages`}
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <AppLink to={route("/how-to-play")}>How to Play</AppLink>
          <AppLink to={route("/support")}>Support</AppLink>
          <AppLink to={route("/privacy")}>Privacy</AppLink>
          <AppLink to={route("/terms")}>Terms</AppLink>
        </nav>
      </div>
    </aside>
  );
}
