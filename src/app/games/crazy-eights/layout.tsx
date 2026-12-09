import { Outlet } from "react-router";
import { GameFooter } from "../_components/game-footer";
import { SubNav } from "../_components/sub-nav";
import { GameSiteContext } from "../_lib/game-site";
import { SITE } from "./_lib/site";

/**
 * Wraps every Crazy Eights page inside the site's own header and footer: the
 * game's navigation above, its closing band below.
 */
export default function CrazyEightsLayout() {
  return (
    <GameSiteContext value={SITE}>
      <SubNav />
      <Outlet />
      <GameFooter />
    </GameSiteContext>
  );
}
