"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ActionLink } from "@/components/atoms/ActionLink";
import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { WhatsAppDock } from "@/components/organisms/WhatsAppDock";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { href, routes } from "@/lib/routes";
import { whatsAppLink } from "@/lib/whatsapp";

/**
 * The action that follows the reader down the page.
 *
 * On a phone and a tablet the header's "build your price" button is
 * hidden below `lg`, because the rail has no room for the five nav labels, the
 * language toggle and a button all at once. That left the whole phone layout with no standing call to action at
 * all: a visitor three sections into the price list had to scroll back up to
 * the top or all the way down to the footer. This is the bar that fixes it,
 * and it is scoped to exactly the range where the header button is missing.
 *
 * From `lg` up the header button is back, so the bar would be a second copy of
 * it eating 72px of every screen. Above that breakpoint this falls back to the
 * round WhatsApp dock, which is what was there before.
 *
 * It is z-30 rather than z-40 on purpose. The mobile menu's scrim sits at
 * z-[35], so the bar dims underneath the menu instead of standing lit over it.
 *
 * It stays out of the way until the reader has left the first screen. On the
 * home page the hero already carries this exact button, so showing the bar at
 * the top printed the same words twice, one under the other, and covered the
 * carousel's own dots while doing it. The threshold is three quarters of the
 * window rather than a fixed pixel count, because the first screen is the
 * window: on a short phone it is short.
 */
export function StickyCta({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const [past, setPast] = useState(false);

  useEffect(() => {
    /*
      A plain scroll listener, not an observer on some sentinel element: the
      bar has to behave the same on the home page, which opens on a full
      height photograph, and on an inner page, which opens on a short band.
      Scroll position is the only thing both of them share.
    */
    const check = () => setPast(window.scrollY > window.innerHeight * 0.75);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  /*
    The booking page already pins its own bar to the bottom of the window,
    carrying the running total and the same WhatsApp action. Two stacked bars
    on a 375px screen is most of the fold, and the one underneath would be the
    one that knows the price, so this stands down there.
  */
  const onBooking = pathname?.endsWith(`/${routes.booking}`) ?? false;
  /*
    On the rooms page "build your price" would be read as the price of a room,
    which is not what it builds. The bar asks about a room there instead, and
    drops the round button, since both would open the same chat.
  */
  const onStay = pathname?.endsWith(`/${routes.stay}`) ?? false;
  const stayMessage = onStay ? dict.stay.whatsappMessage : undefined;

  return (
    <>
      {onBooking ? null : (
        <div
          className={cn(
            `fixed inset-x-0 bottom-0 z-30 border-t border-line-dark bg-abyss px-4
            pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden`,
            // Transform and opacity only. Animating the height would relayout
            // the bar's own contents on every frame of the reveal.
            "transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
            /*
              `invisible` while parked, not just opacity 0. A control that is
              only transparent is still in the tab order and still read out, so
              a keyboard user would land on a button sitting off the bottom of
              the screen. visibility:hidden takes it out of both, and is not in
              the transition list, so it lifts the instant the bar is asked for
              and the slide up still plays.
            */
            past
              ? "visible translate-y-0 opacity-100"
              : "invisible translate-y-full opacity-0",
          )}
        >
          {onStay ? (
            <ActionLink
              href={whatsAppLink(stayMessage)}
              external
              mark={<WhatsAppGlyph size={18} />}
              className="w-full"
            >
              {dict.stay.ctaPrimary}
            </ActionLink>
          ) : (
            <div className="flex items-center gap-2.5">
              <ActionLink
                href={href(locale, "booking")}
                icon="ArrowRight"
                className="flex-1"
              >
                {dict.nav.cta}
              </ActionLink>
              <a
                href={whatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.footer.whatsapp}
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-full
                border-2 border-foam text-foam transition-[background-color,color,transform]
                duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-foam hover:text-abyss
                active:scale-95"
              >
                <WhatsAppGlyph size={22} />
              </a>
            </div>
          )}
        </div>
      )}

      <WhatsAppDock
        dict={dict}
        message={stayMessage}
        className="max-lg:hidden"
      />
    </>
  );
}
