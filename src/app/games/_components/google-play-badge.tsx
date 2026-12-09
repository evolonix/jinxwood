import { useGameSite } from "../_lib/game-site";

interface GooglePlayBadgeProps {
  className?: string;
}

/**
 * Google's own "Get it on Google Play" badge, linking to the Play listing.
 * Google's brand rules allow only their badge artwork, unaltered — so unlike
 * the App Store badge this is their image (the game's GameSite names the file,
 * from play.google.com/intl/en_us/badges, 646 x 250). Its black shape is the
 * middle 168px of that height, so at 86px tall it stands as tall as the App
 * Store badge (58px); the negative margins take back Google's transparent
 * clear space so the badges line up and the gap between them reads true.
 * The image takes no pointer events, so the whole badge is the link's hand
 * cursor: otherwise Safari's Live Text finds the words in the artwork and
 * shows a text cursor over them.
 */
export function GooglePlayBadge({ className }: GooglePlayBadgeProps) {
  const site = useGameSite();
  return (
    <a
      href={site.googlePlay.url}
      target="_blank"
      rel="noopener noreferrer"
      // Starts with the words in the badge artwork, then says which game and
      // that it leaves the site.
      aria-label={`Get it on Google Play: ${site.name} (opens in a new tab)`}
      className={["inline-flex rounded-xl", className]
        .filter(Boolean)
        .join(" ")}
    >
      <img
        src={site.googlePlay.badge}
        alt=""
        width={222}
        height={86}
        draggable={false}
        className="pointer-events-none -mx-[13px] -my-[14px] h-[86px] w-auto max-w-none select-none"
      />
    </a>
  );
}
