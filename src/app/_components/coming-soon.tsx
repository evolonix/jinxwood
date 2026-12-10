import { Link } from "react-router";
import { COMING_SOON } from "../_lib/content";

interface ComingSoonProps {
  /** Heading level for the section's title, to fit the page's outline; each
   *  game's name sits one level below it. */
  as?: "h2" | "h3";
  className?: string;
}

/**
 * The games on their way: each one's icon, name and line, marked as coming
 * soon. A game that already has its own pages links to them from its name,
 * stretched over the whole tile as a game card's is; the rest are not links.
 * Nothing is drawn when the list is empty.
 */
export function ComingSoon({ as: Heading = "h2", className }: ComingSoonProps) {
  if (COMING_SOON.length === 0) return null;
  const Name = Heading === "h2" ? "h3" : "h4";
  return (
    <section aria-labelledby="coming-soon" className={className}>
      <Heading id="coming-soon" className="text-2xl sm:text-3xl">
        Coming soon
      </Heading>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2">
        {COMING_SOON.map((game) => (
          <li
            key={game.slug}
            className={[
              "bg-night-raised ring-night-line flex items-start gap-5 rounded-3xl p-6 ring-1",
              game.page &&
                "group hover:shadow-glow relative transition-shadow duration-300",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <img
              src={game.icon.src}
              width={game.icon.width}
              height={game.icon.height}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-20 w-20 shrink-0 rounded-[22%] shadow-lg ring-1 ring-white/10"
            />
            <div className="min-w-0">
              <Name className="text-xl text-balance sm:text-2xl">
                {game.page ? (
                  <Link
                    to={game.page}
                    viewTransition
                    className="group-hover:text-ember transition-colors after:absolute after:inset-0 after:rounded-3xl"
                  >
                    <NameText name={game.name} />
                  </Link>
                ) : (
                  <NameText name={game.name} />
                )}
              </Name>
              <p className="text-parchment-muted mt-1">{game.line}</p>
              <p className="text-ember mt-2 text-sm font-semibold tracking-wide uppercase">
                Coming soon
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A game's name, with what follows the colon ("Six-Card", "Two-Handed") kept
 *  on one line, so a narrow tile never breaks it at its hyphen. */
function NameText({ name }: { name: string }) {
  const at = name.indexOf(": ");
  if (at < 0) return name;
  return (
    <>
      {name.slice(0, at + 1)}{" "}
      <span className="whitespace-nowrap">{name.slice(at + 2)}</span>
    </>
  );
}
