import { notFound } from "next/navigation";

/**
 * Nothing renders here, and nothing is meant to.
 *
 * Next only reaches for a not-found file from a segment it actually matched.
 * Every real route on this site is a static segment, so an unknown path under a
 * locale matched nothing below /[locale] and fell straight through to the
 * framework's own bare 404, which carries no header, no footer and no copy.
 * This catch-all gives that path something to match, and calling notFound()
 * from it hands the request to the not-found file beside it.
 *
 * A static segment always wins over a catch-all, so no real route is shadowed.
 *
 * KNOWN DEFECT, measured on Next 16.3.4: the response comes back 200, not 404.
 * An unmatched path with no catch-all at all does return 404 (curl /foo.bar
 * proves it), so it is this page that swallows the status; awaiting params
 * first was tried and changes nothing. That makes every mistyped URL a soft
 * 404 a crawler is entitled to index.
 *
 * The fix is structural rather than local. The status only survives when Next
 * itself handles the miss, which needs an app/not-found.tsx, which in turn
 * needs an app/layout.tsx to own the html and body tags: today those live in
 * app/[locale]/layout.tsx so the lang attribute can follow the route. Moving
 * them is a change to the locale, font and provider setup, so it is not being
 * done here as a side effect.
 */
export default function CatchAllNotFound(): never {
  notFound();
}
