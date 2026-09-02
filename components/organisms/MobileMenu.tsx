"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n";
import { href, navKeys, navLabel } from "@/lib/routes";

const SPRING = "duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]";

/**
 * The phone navigation.
 *
 * The trigger is three rules. The outer two rotate into a cross and the middle
 * one collapses into the centre, so the control changes meaning without ever
 * swapping the icon out from under the reader.
 *
 * The sheet drops out of the rail. Its frame is the capsule's own box, to the
 * pixel: `inset-x-4 top-4` are the header's own `px-4 pt-4`, and the corner is
 * the shell radius the capsule is cut with. The frame clips, and the panel
 * inside it starts a full height above the cut, so opening unrolls the menu
 * downward from behind the pill rather than cross-fading over the whole screen.
 *
 * The panel is sand where the rail is paper, which is what keeps the capsule
 * legible sitting on top of it. Only transform and opacity move.
 *
 * It is as tall as what it holds, not as tall as the screen. The frame is left
 * without a bottom edge so the panel's own content sets the height, and the
 * menu reads as a card hanging off the rail rather than a takeover. The cap is
 * only there so a longer menu on a short screen scrolls instead of running off
 * the bottom.
 */
/*
  One class per step of the stagger. Written out rather than composed from the
  index, because Tailwind scans the source for complete class names and would
  never see a delay it has to compute.
*/
const STAGGER = [
  "delay-[80ms]",
  "delay-[140ms]",
  "delay-[200ms]",
  "delay-[260ms]",
  "delay-[320ms]",
  "delay-[380ms]",
] as const;

const stagger = (step: number) => STAGGER[Math.min(step, STAGGER.length - 1)];

export function MobileMenu({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  /*
    The sheet mounts closed and is revealed a tick later, which is what gives
    the transition a from-state to run out of. The tick is a timer rather than
    an animation frame: frames are not scheduled while the tab is in the
    background, and a menu that opens invisible is worse than one that skips
    its animation.
  */
  const [entered, setEntered] = useState(false);

  const close = () => {
    setEntered(false);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;

    const tick = setTimeout(() => setEntered(true), 20);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("keydown", onKey);

    /*
      The lock goes on the root, not on the body. `html` is this document's
      scrolling element, and `overflow: hidden` on the body never propagated to
      it, so the page went on scrolling behind an open menu.

      The rail is laid out inside the scrollbar, and the frame is positioned
      against the viewport outside it, so wherever the scrollbar is a classic
      one the two disagree about where the right edge is by exactly its width.
      Measuring it and handing it to the frame lets the frame trim its own edge
      back to the rail's. Overlay scrollbars measure zero, so a phone sets
      nothing and both branches collapse to the same layout. Nothing is padded:
      the lock does not take the scrollbar away, so nothing reflows.
    */
    const root = document.documentElement;
    const gutter = window.innerWidth - root.clientWidth;

    root.style.overflow = "hidden";
    if (gutter > 0) root.style.setProperty("--lock-gutter", `${gutter}px`);

    return () => {
      clearTimeout(tick);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      root.style.removeProperty("--lock-gutter");
    };
  }, [open]);

  const links = navKeys;

  return (
    <>
      <button
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? dict.nav.close : dict.nav.menu}
        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full
          bg-ink/[0.05] text-ink transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]
          hover:bg-ink/[0.09] active:scale-95 lg:hidden"
      >
        <span aria-hidden className="relative block size-[18px]">
          <span
            className={cn(
              "absolute inset-x-0 top-1/2 h-px origin-center bg-current transition-transform",
              SPRING,
              open ? "rotate-45" : "-translate-y-[5px]",
            )}
          />
          <span
            className={cn(
              "absolute inset-x-0 top-1/2 h-px origin-center bg-current",
              "transition-[scale,opacity]",
              SPRING,
              open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100",
            )}
          />
          <span
            className={cn(
              "absolute inset-x-0 top-1/2 h-px origin-center bg-current transition-transform",
              SPRING,
              open ? "-rotate-45" : "translate-y-[5px]",
            )}
          />
        </span>
      </button>

      {/*
        createPortal needs a document, and the server render has none. It never
        needs one: `open` is false on the server and on the hydrating render,
        so the portal is only ever built after a click, on the client.

        The portal is not decoration. The rail carries `backdrop-blur-xl`, and
        a backdrop-filter makes the element a containing block for every
        `position: fixed` descendant. Rendered in place, the frame's inset
        resolved against the 343x56 pill instead of the viewport, so the menu
        measured 56px tall with its contents hanging out of the bottom of it.
      */}
      {open
        ? createPortal(
            <>
              <button
                type="button"
                tabIndex={-1}
                aria-hidden
                onClick={close}
                className={cn(
                  "fixed inset-0 z-[35] cursor-default bg-abyss/35 transition-opacity lg:hidden",
                  SPRING,
                  entered ? "opacity-100" : "opacity-0",
                )}
              />

              <div
                id="mobile-menu"
                className="fixed left-4 right-[calc(1rem+var(--lock-gutter,0px))] top-4 z-40
                  overflow-hidden rounded-shell lg:hidden"
              >
                <div
                  className={cn(
                    "flex max-h-[calc(100dvh-2rem)] flex-col gap-6 overflow-y-auto rounded-shell",
                    "bg-foam-warm px-6 pb-7 pt-24 shadow-lift transition-transform",
                    SPRING,
                    entered ? "translate-y-0" : "-translate-y-full",
                  )}
                >
                  <nav aria-label={dict.nav.menu}>
                    <ul className="flex flex-col gap-1">
                      {links.map((key, index) => {
                        const targetHref = href(locale, key);
                        const isLocaleRoot =
                          targetHref.split("/").filter(Boolean).length <= 1;
                        const active =
                          pathname === targetHref ||
                          (!isLocaleRoot &&
                            pathname.startsWith(`${targetHref}/`));

                        return (
                          <li key={key}>
                            <Link
                              href={targetHref}
                              onClick={close}
                              aria-current={active ? "page" : undefined}
                              className={cn(
                                stagger(index),
                                "flex min-h-12 items-center font-display",
                                "text-[clamp(1.65rem,7.2vw,2.05rem)] leading-[1.06]",
                                active
                                  ? "font-bold text-ink"
                                  : "font-normal text-ink-soft hover:text-ink",
                                "transition-[translate,opacity,color]",
                                SPRING,
                                entered
                                  ? "translate-y-0 opacity-100"
                                  : "translate-y-3 opacity-0",
                              )}
                            >
                              {navLabel(dict, key)}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>

                  {/*
                    No WhatsApp button here any more. It is a fixed control at
                    the bottom right of every page now, so repeating it inside
                    the menu would put the same action on screen twice.
                  */}
                  <div
                    className={cn(
                      stagger(links.length),
                      "flex flex-col gap-4 transition-[translate,opacity]",
                      SPRING,
                      entered
                        ? "translate-y-0 opacity-100"
                        : "translate-y-3 opacity-0",
                    )}
                  >
                    <Eyebrow>{dict.footer.contactTitle}</Eyebrow>
                    <ActionLink
                      href={href(locale, "booking")}
                      size="lg"
                      icon="ArrowRight"
                      onClick={close}
                      className="w-full justify-between"
                    >
                      {dict.nav.cta}
                    </ActionLink>
                  </div>
                </div>
              </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}
