import { ActionLink } from "@/components/atoms/ActionLink";
import { Wordmark } from "@/components/atoms/Wordmark";
import { HeaderShell } from "@/components/organisms/HeaderShell";
import { LocaleToggle } from "@/components/organisms/LocaleToggle";
import { MobileMenu } from "@/components/organisms/MobileMenu";
import { NavLink } from "@/components/molecules/NavLink";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { href, navKeys, navLabel } from "@/lib/routes";

/**
 * The navigation is a floating rail rather than a bar pinned to the top edge.
 * It keeps its own margin from the viewport, so the page colour shows above
 * and around it and the hero reads as open water behind glass.
 *
 * The blur sits on a sticky element, which is the only place it is cheap: the
 * compositor rasterises it once instead of on every scroll frame.
 */
export function SiteHeader({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    /*
      The height is pinned rather than left to the pill inside it, because the
      home hero and every PageIntro pull themselves up by exactly this much to
      sit behind the rail. Left to itself the header measured 76px while those
      sections pulled up 96px, so the hero sat twenty pixels high and a strip of
      the section below it showed above the fold. Change this and change the
      -mt-[4.75rem] in HeroCarousel and PageIntro with it.
    */
    <header className="sticky top-0 z-50 h-[4.75rem] px-4 pt-4 sm:px-6">
      <HeaderShell>
        <Wordmark href={href(locale, "home")} />

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label={dict.nav.menu}
        >
          {navKeys.map((key) => (
            <NavLink key={key} href={href(locale, key)}>
              {navLabel(dict, key)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleToggle locale={locale} />
          <ActionLink
            href={href(locale, "booking")}
            size="sm"
            icon="ArrowRight"
            /*
              lg, not sm, and the whole rail switches with it.

              Two faults were measured here. Between 640 and 767 the rail was
              carrying the wordmark, the language toggle, this button and the
              hamburger all at once. Moving the button to md fixed that band
              and exposed the second: laid out in full, with what
              were then five Indonesian nav labels, the rail needed 795px of content width, and a 768px
              tablet only offers 753 once the scrollbar is taken out. It
              overflowed the viewport by 25px.

              So the switch is at lg, where there is room for the labels, and
              a tablet in portrait keeps the hamburger, which is what it wants
              anyway. The bottom action bar covers the same band.
            */
            className="hidden lg:inline-flex"
          >
            {dict.nav.cta}
          </ActionLink>
          <MobileMenu locale={locale} dict={dict} />
        </div>
      </HeaderShell>
    </header>
  );
}
