/**
 * Stands where the store badges go while a game is in neither store: the same
 * size as a badge, so the layout around it holds, but plain text and not a
 * link, since there is nothing to download yet. The badges replace it the day
 * a listing goes live (the game's GameSite).
 */
export function ComingSoonBadge({ className }: { className?: string }) {
  return (
    <p
      className={[
        "ring-night-edge inline-flex min-h-[58px] flex-col justify-center rounded-xl px-4 py-2.5 leading-none ring-1",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="text-ember text-[0.625rem] font-semibold tracking-[0.18em] uppercase">
        Coming soon
      </span>{" "}
      <span className="text-parchment mt-1 text-base font-semibold tracking-tight">
        App Store and Google Play
      </span>
    </p>
  );
}
