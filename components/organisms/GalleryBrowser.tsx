"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Cluster } from "@/components/atoms/Cluster";
import { Glyph } from "@/components/atoms/Glyph";
import { Skeleton } from "@/components/atoms/Skeleton";
import { Stack } from "@/components/atoms/Stack";
import { PhotoPrint } from "@/components/molecules/PhotoPrint";
import {
  galleryCategories,
  photos,
  type GalleryCategory,
} from "@/content/gallery";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type Filter = GalleryCategory | "all";

/*
  The chip a control in the lightbox is drawn as. Solid deep water with a solid
  rule around it, not a translucent pane: the ground behind it is a photograph
  now, and a glassy button over a photograph is unreadable.
*/
const control =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-abyss/85 text-foam " +
  "ring-1 ring-line-dark transition-[background-color,transform] duration-500 " +
  "ease-[var(--ease-spring)] hover:bg-abyss-soft active:scale-95";

export function GalleryBrowser({ dict }: { dict: Dictionary }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  /*
    The lightbox asks for the full file, which on a phone connection is the one
    wait on this page long enough to need saying out loud. The thumbnails do
    not: they are already on screen at the size they were fetched at.

    What is held is which photograph finished loading, not a boolean. Stepping
    to the next one then makes the flag false on its own, by no longer matching,
    where a boolean would have needed an effect to put it back.
  */
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const visible = useMemo(
    () =>
      filter === "all"
        ? photos
        : photos.filter((photo) => photo.category === filter),
    [filter],
  );

  const close = useCallback(() => {
    setOpenIndex(null);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        return (current + delta + visible.length) % visible.length;
      });
    },
    [visible.length],
  );

  // Escape closes, arrows move, and the page behind stays put while open.
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  const filters: Filter[] = ["all", ...galleryCategories];
  const active = openIndex !== null ? visible[openIndex] : null;

  const enlargedReady = active !== null && loadedSrc === active.src;
  const activeCaption = active
    ? dict.gallery.alt[active.altKey as keyof typeof dict.gallery.alt]
    : "";

  return (
    <Stack gap="lg">
      <Cluster gap="xs" as="ul">
        {filters.map((value) => (
          <li key={value}>
            <button
              type="button"
              onClick={() => {
                setFilter(value);
                setOpenIndex(null);
              }}
              aria-pressed={filter === value}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-[14px]",
                "transition-[background-color,color,box-shadow,transform] duration-500 ease-[var(--ease-spring)] active:scale-[0.97]",
                filter === value
                  ? "bg-ink text-foam shadow-float"
                  : "bg-foam-warm text-ink-soft hover:bg-line hover:text-ink",
              )}
            >
              {dict.gallery.filters[value]}
            </button>
          </li>
        ))}
      </Cluster>

      {visible.length === 0 ? (
        <p className="opacity-65">{dict.gallery.empty}</p>
      ) : (
        /*
          Prints scattered down columns rather than tiles snapped to a grid.
          The gutter is wider than it was because each print sits at a small
          angle, and two degrees on a wide one needs somewhere to go.
        */
        <div className="gap-7 sm:columns-2 lg:columns-3">
          {visible.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              aria-label={dict.gallery.open}
              onClick={(event) => {
                lastFocused.current = event.currentTarget;
                setOpenIndex(index);
              }}
              // Raised out of the flow on hover, so the print that lifts passes
              // in front of the ones it is tilted into rather than under them.
              className="group relative z-0 mb-7 block w-full cursor-pointer break-inside-avoid rounded-[var(--radius-soft)] hover:z-10 focus-visible:z-10"
            >
              <PhotoPrint
                photo={photo}
                caption={
                  dict.gallery.alt[
                    photo.altKey as keyof typeof dict.gallery.alt
                  ]
                }
                index={index}
              />
            </button>
          ))}
        </div>
      )}

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dict.gallery.title}
          className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-abyss p-4"
        >
          {/*
            The photograph is its own backdrop: the same file, blown past the
            edges and blurred until only its colour is left, with deep water
            laid over the top to hold it down. It costs nothing to fetch, since
            `sizes` matches the print below it and the browser is handed back
            the file it already has, and it means each photograph opens into
            the light it was taken in rather than onto the same flat navy panel.
          */}
          <span aria-hidden className="absolute inset-0 overflow-hidden">
            <Image
              key={`ground-${active.src}`}
              src={active.src}
              alt=""
              fill
              sizes="90vw"
              draggable={false}
              className={cn(
                "scale-125 object-cover blur-3xl saturate-150",
                "transition-opacity duration-700",
                enlargedReady ? "opacity-60" : "opacity-0",
              )}
            />
            <span className="absolute inset-0 bg-abyss/55" />
          </span>

          {/*
            Anywhere off the print closes. Kept out of the tab order and out of
            the accessibility tree: the labelled close button below is the one a
            keyboard or a screen reader is meant to find.
          */}
          <button
            type="button"
            aria-hidden
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 cursor-zoom-out"
          />

          <Cluster
            justify="between"
            wrap={false}
            className="relative z-10 text-foam"
          >
            <span className="font-mono text-xs tracking-tight">
              {dict.gallery.counter} {openIndex! + 1} / {visible.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className={control}
            >
              <Glyph name="X" label={dict.gallery.close} />
            </button>
          </Cluster>

          <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center py-4">
            {enlargedReady ? null : (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-x-6 inset-y-8 flex items-center justify-center sm:inset-x-16"
              >
                <span className="sr-only">{dict.common.imageLoading}</span>
                <Skeleton
                  tone="deep"
                  radius="soft"
                  className="h-full w-full max-w-3xl"
                />
              </div>
            )}
            {/*
              The enlargement is the same print, laid flat and lit. Nothing is
              revealed until the file has landed, so the mount never flashes as
              an empty white board waiting for a picture.
            */}
            <figure
              className={cn(
                // `items-center` matters: a flex column stretches its children,
                // which would blow the photograph out to the width of the mount
                // and letterbox it inside its own print.
                "relative flex max-w-full flex-col items-center rounded-[var(--radius-soft)] bg-white p-2.5 pb-3 shadow-raise sm:p-3.5 sm:pb-4",
                "transition-[opacity,transform] duration-500 ease-[var(--ease-spring)]",
                enlargedReady
                  ? "opacity-100"
                  : "pointer-events-none scale-[0.97] opacity-0",
              )}
            >
              <Image
                // Remounted per photograph, so stepping to the next one starts
                // from "not ready" instead of showing the previous frame flag.
                key={active.src}
                src={active.src}
                alt={activeCaption}
                width={active.width}
                height={active.height}
                sizes="90vw"
                draggable={false}
                onLoad={() => setLoadedSrc(active.src)}
                /*
                  Held off the viewport rather than off the mount. The chrome
                  above and below it is a fixed height, so the room left for a
                  print is arithmetic, and doing it this way keeps the caption
                  on screen on a short phone rather than pushing it past the
                  bottom of the window.
                */
                className="max-h-[calc(100svh-13.5rem)] w-auto max-w-full rounded-[calc(var(--radius-soft)-0.625rem)] object-contain sm:max-h-[calc(100svh-14rem)]"
              />
              {/*
                Zero wide with a full-width floor. A caption long enough to run
                past a portrait print would otherwise widen the mount and leave
                the photograph floating in a field of white, so it is given no
                say in how wide the print is and told to fill whatever it gets.
                Two lines is the ceiling, which is what the height above is
                reserved for.
              */}
              <figcaption className="line-clamp-2 w-0 min-w-full pt-2.5 text-left font-mono text-[10px] uppercase leading-[1.5] tracking-[0.18em] text-ink-soft sm:pt-3">
                {activeCaption}
              </figcaption>
            </figure>
          </div>

          <Cluster justify="center" gap="sm" className="relative z-10">
            <button type="button" onClick={() => step(-1)} className={control}>
              <Glyph name="ChevronLeft" label={dict.gallery.previous} />
            </button>
            <button type="button" onClick={() => step(1)} className={control}>
              <Glyph name="ChevronRight" label={dict.gallery.next} />
            </button>
          </Cluster>
        </div>
      ) : null}
    </Stack>
  );
}
