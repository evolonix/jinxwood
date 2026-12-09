import { useState } from "react";
import { useGameSite } from "../_lib/game-site";
import { AppStoreBadge } from "./app-store-badge";
import { ComingSoonBadge } from "./coming-soon-badge";
import { GooglePlayBadge } from "./google-play-badge";

interface StoreBadgesProps {
  className?: string;
  /** Where there's room for one badge only: the visitor's own store. */
  single?: boolean;
  /** The App Store custom product page to link (Google Play has the one listing). */
  page?: string;
}

/**
 * The store badges, wherever the site asks for the download: one for each
 * store whose listing is live (the game's GameSite says which). `single` picks
 * the one that fits the device: Google Play on Android and Chromebooks (which
 * install from Google Play), the App Store everywhere else. A game in neither
 * store yet shows that it is coming instead, so there is never a dead link.
 */
export function StoreBadges({ className, single, page }: StoreBadgesProps) {
  const { appStore, googlePlay } = useGameSite();
  const [playDevice] = useState(
    () =>
      typeof navigator !== "undefined" &&
      /Android|CrOS/i.test(navigator.userAgent),
  );

  if (!appStore.live && !googlePlay.live)
    return <ComingSoonBadge className={className} />;
  if (!googlePlay.live)
    return <AppStoreBadge className={className} page={page} />;
  if (!appStore.live) return <GooglePlayBadge className={className} />;
  if (single)
    return playDevice ? (
      <GooglePlayBadge className={className} />
    ) : (
      <AppStoreBadge className={className} page={page} />
    );
  return (
    <span
      className={["inline-flex flex-wrap items-center gap-3", className]
        .filter(Boolean)
        .join(" ")}
    >
      <AppStoreBadge page={page} />
      <GooglePlayBadge />
    </span>
  );
}
