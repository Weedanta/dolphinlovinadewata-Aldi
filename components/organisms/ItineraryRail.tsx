"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { TimeStamp } from "@/components/atoms/TimeStamp";
import { cn } from "@/lib/cn";

export type ItineraryBeatCard = {
  id: string;
  atMinutes: number;
  title: string;
  body: string;
  icon: GlyphName;
  photo?: string;
};

/*
  The rail runs the full width of the section, not the width of the Container,
  so it has to sit outside one. Inside a `max-w-6xl` container it stopped 187px
  short of each edge on a wide screen and the section's ground showed through
  as a strip beside it, which read as the rail being clipped.

  Leaving the container costs the alignment, so the track pays it back as
  padding: the same gutter the Container would have applied, computed the same
  way. Below 72rem that is just the gutter; above it, half the slack plus the
  gutter. The first card therefore starts on the same vertical as the heading
  above it while the track itself still reaches both edges of the screen.
*/
const GUTTER = "pl-[max(1.25rem,calc((100%-72rem)/2+1.25rem))] pr-[max(1.25rem,calc((100%-72rem)/2+1.25rem))]";
const GUTTER_SM =
  "sm:pl-[max(2rem,calc((100%-72rem)/2+2rem))] sm:pr-[max(2rem,calc((100%-72rem)/2+2rem))]";

/**
 * The morning, as a rail the page pushes you along.
 *
 * The stage is taller than the screen by exactly the distance the track has to
 * travel, and the track is pinned to the top of it. Scrolling down therefore
 * spends that height moving the morning sideways, one to one: the reader keeps
 * the only gesture they have while the content changes axis under them.
 *
 * A line runs the length of the track with a dot on each beat, and a tide beam
 * fills it as you go. The beam is scaled rather than widened — width is a
 * layout property — and it is scaled to reach the right edge of whatever is on
 * screen, so it always reads as "the morning so far".
 *
 * Two ways out, because a pinned section that fails is a section you cannot get
 * past. If the measurement never happens — no script, a tab that never got a
 * frame — `travel` stays zero and the stage collapses to its natural height
 * with the track a plain swipeable scroller. A visitor who has asked for
 * reduced motion gets that same scroller by choice.
 */
export function ItineraryRail({
  beats,
  label,
}: {
  beats: ItineraryBeatCard[];
  label: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [span, setSpan] = useState({ travel: 0, visible: 0, total: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      const total = track.scrollWidth;
      const visible = viewport.clientWidth;
      setSpan({ travel: Math.max(0, total - visible), visible, total });
    };

    /*
      A timer rather than an animation frame. Frames are not scheduled in a
      background tab, and a stage measured at zero there would stay collapsed
      even after the reader came back to it.
    */
    const tick = setTimeout(measure, 0);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(tick);
      window.removeEventListener("resize", measure);
    };
  }, [beats.length]);

  const pinned = span.travel > 0 && !reduced;

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -span.travel]);
  /*
    At rest the beam already covers one screenful, because one screenful is
    already behind you. It finishes at 1, which is the whole track.
  */
  const beam = useTransform(
    scrollYProgress,
    [0, 1],
    [span.total > 0 ? span.visible / span.total : 0, 1],
  );

  return (
    <div
      ref={stageRef}
      className="relative"
      style={pinned ? { height: `calc(100vh + ${span.travel}px)` } : undefined}
    >
      <div
        ref={viewportRef}
        {...(pinned ? {} : { role: "group", "aria-label": label, tabIndex: 0 })}
        className={cn(
          "flex items-center",
          pinned
            ? "sticky top-0 h-screen overflow-hidden"
            : `snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-3
               [-ms-overflow-style:none] [scrollbar-width:none]
               scroll-pl-[max(1.25rem,calc((100%-72rem)/2+1.25rem))]
               sm:scroll-pl-[max(2rem,calc((100%-72rem)/2+2rem))]
               [&::-webkit-scrollbar]:hidden`,
        )}
      >
        <motion.ol
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className={cn(
            "relative flex w-max items-stretch gap-4",
            GUTTER,
            GUTTER_SM,
          )}
        >
          {/*
            The thread, then the beam over it. Both sit under the dots in the
            paint order, and each dot punches a hole with a ring in the page
            colour, so the line passes behind the markers instead of through.
          */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[1.375rem] h-px bg-line"
          />
          {pinned ? (
            <motion.span
              aria-hidden
              style={{ scaleX: beam }}
              className="pointer-events-none absolute inset-x-0 top-[1.375rem] h-px origin-left bg-tide"
            />
          ) : null}

          {beats.map((beat) => (
            <li
              key={beat.id}
              className="flex w-[16.5rem] shrink-0 snap-start flex-col sm:w-[17.5rem]"
            >
              {/*
                The marker on the thread: a filled disc carrying the beat's
                icon, centred over its card. The ring in the page colour cuts
                the line so it runs behind the disc rather than through it.
              */}
              <span aria-hidden className="mb-4 flex h-11 justify-center">
                <span className="flex size-11 items-center justify-center rounded-full bg-tide text-white shadow-float ring-[6px] ring-foam">
                  <Glyph name={beat.icon} size={20} />
                </span>
              </span>

              <article className="flex flex-1 flex-col gap-3 rounded-shell bg-white p-4 shadow-float">
                <span className="flex items-center gap-2 self-start rounded-full bg-tide/10 px-3 py-1.5 text-tide">
                  <Glyph name="Clock" size={15} />
                  <span className="font-mono text-sm font-semibold tabular-nums">
                    ±
                    <TimeStamp minutes={beat.atMinutes} className="font-semibold" />
                  </span>
                </span>

                <h3 className="flex items-center gap-2.5 px-1 font-display text-[1.05rem] leading-snug">
                  <Glyph name={beat.icon} size={20} className="text-abyss" />
                  {beat.title}
                </h3>

                <p className="flex-1 px-1 text-[14px] leading-relaxed text-ink-soft">
                  {beat.body}
                </p>

                {beat.photo ? (
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-soft">
                    <Image
                      src={beat.photo}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 17rem, 16rem"
                      className="object-cover"
                    />
                  </span>
                ) : (
                  /*
                    No photograph of this moment, so the icon stands in at the
                    photo's size and the cards in the row still share a height.
                  */
                  <span className="flex aspect-[4/3] items-center justify-center rounded-soft bg-foam-warm text-tide">
                    <Glyph name={beat.icon} size={48} />
                  </span>
                )}
              </article>
            </li>
          ))}
        </motion.ol>
      </div>
    </div>
  );
}
