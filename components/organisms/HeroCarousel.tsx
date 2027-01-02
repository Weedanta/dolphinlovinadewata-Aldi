"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { m, type Variants } from "motion/react";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Glyph } from "@/components/atoms/Glyph";
import { Price } from "@/components/atoms/Price";
import { heroHighlights } from "@/content/facilities";
import {
  heroSlides,
  type HeroDestination,
  type HeroSlide,
} from "@/content/gallery";
import { stayHighlights } from "@/content/stay";
import { useCatalog } from "@/components/providers/CatalogProvider";
import type { Locale } from "@/content/types";
import { photoAlt } from "@/lib/altText";
import { cheapestRateIdr } from "@/lib/catalog/select";
import { defaultCurrency, type Dictionary } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { cn } from "@/lib/cn";
import { whatsAppLink } from "@/lib/whatsapp";

/** Ten seconds a slide, which is the figure the client asked for. */
const HOLD_MS = 10_000;

/* Widened from its literal type, so a slide's optional fields can be read. */
const chapters: readonly HeroSlide[] = heroSlides;

/*
  The headline arrives a word at a time out of a mask. Each word is a block
  inside a clipped span, so what moves is a transform on the word rather than
  the height of the line, and the paragraph never reflows while it plays.
*/
const line: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.05 } },
};

const word: Variants = {
  hidden: { y: "135%" },
  shown: {
    y: "0%",
    transition: { type: "spring", stiffness: 150, damping: 22, mass: 0.9 },
  },
};

/*
  Static variants, one per delay.

  Two things were tried here and neither should come back. A dynamic variant
  reading its delay from `custom` does not re-resolve when the block remounts,
  which left the eyebrow and the paragraph at opacity 0 from the second slide
  onward. Wrapping the block in AnimatePresence with an exit variant was worse:
  the exit never reported itself finished, so the outgoing copy was held on
  screen forever and the headline stayed on slide one while the photograph
  changed behind it.

  The block is keyed on the index with no exit at all. React drops the old copy
  the instant the slide changes and the new copy plays its entrance, which is
  the only handshake involved. The cross-fade the eye actually reads is the
  photograph behind it, and that is a plain opacity transition in CSS.
*/
const fadeAt = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 18 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 140, damping: 22, delay },
  },
});

const fadeLede = fadeAt(0.2);
const fadePrice = fadeAt(0.32);

/**
 * The first screen: a photograph the full height of the window with the copy
 * sitting in its lower left corner, and both of them changing together every
 * ten seconds.
 *
 * The four slides are four chapters, and each one argues a different thing:
 * what the trip is, how the morning runs, why this boat waits where the others
 * chase, and where to sleep the night before. Photograph, words, price and both buttons turn over together,
 * so a chapter never argues one thing and points at another. Swapping only the
 * image would leave a headline about a sunrise over a photograph of a reef.
 *
 * The chapter table -- picture, destinations, and which one carries the price
 * -- is `heroSlides` in `content/gallery.ts`; the words are the matching entry
 * in `dict.hero.slides`. The two are ordered the same and read by index.
 *
 * The height is fixed rather than a minimum. Under `min-h` the section grew to
 * fit whichever headline was playing, so a two line slide and a three line
 * slide stood at different heights and the fold moved under the reader every
 * ten seconds. One screen, every slide, no exceptions.
 *
 * The pull up has to equal the header's height exactly. It used to be an eyeball
 * figure that was twenty pixels too large, which put the foot of the hero twenty
 * pixels above the fold and let the next section peek in underneath it. The cap
 * at 100svh is for phones, where 100vh counts the strip behind the address bar
 * and would push the buttons off the bottom of the screen.
 *
 * Every layer that moves is a transform or an opacity. The pictures are all
 * mounted from the first paint and cross-fade in place, which is why changing
 * slide never reflows the copy.
 */
export function HeroCarousel({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [index, setIndex] = useState(0);
  /*
    Whether the stage has turned over at least once. Until it has, the copy on
    screen is the copy the server sent, and it is painted as it arrives rather
    than parked under its masks. The headline is the page's largest paint, so
    an entrance on the first slide held LCP back until hydration had run and
    the spring had played: 1.6 s on a phone, measured, for words that were
    already in the HTML. Every later slide still makes its entrance.
  */
  const [turned, setTurned] = useState(false);
  /*
    The later slides are mounted a beat after the first paint, not with it.
    Mounted at once they are in the viewport at opacity 0, so the browser
    fetches them straight away and they compete with the first photograph and
    the page's scripts for the connection. A timer rather than a frame, for the
    background tab reason given below; either way they have ten seconds.
  */
  const [warm, setWarm] = useState(false);

  const slides = dict.hero.slides;
  const count = Math.min(slides.length, chapters.length);

  const show = (position: number) => {
    setTurned(true);
    setIndex(position);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setTurned(true);
      setIndex((current) => (current + 1) % count);
    }, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [index, count]);

  useEffect(() => {
    const timer = window.setTimeout(() => setWarm(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  const slide = slides[index];
  const chapter = chapters[index];
  const highlights = chapter.highlights === "stay" ? stayHighlights : heroHighlights;
  const cheapest = cheapestRateIdr(useCatalog());

  /*
    Where a chapter's button goes. The itinerary is a section of this same page
    rather than a route of its own, so the second button on the journey chapter
    has to resolve to `/id#itinerary` and let the smooth scroll set on <html>
    carry it there. The rooms chapter's second button leaves the site for
    WhatsApp with the question about a room already written.
  */
  const destination = (target: HeroDestination) => {
    if ("whatsapp" in target) return whatsAppLink(dict.stay.whatsappMessage);
    return target.hash
      ? `${href(locale, target.route)}#${target.hash}`
      : href(locale, target.route);
  };

  return (
    <section
      className="relative isolate -mt-[4.75rem] flex h-screen max-h-[100svh] flex-col
        justify-end overflow-hidden bg-abyss text-foam"
    >
      {/*
        Every photograph is mounted (the first at once, the others a beat
        later -- see `warm`) and cross-faded. The active
        one also drifts: the class is added when the slide becomes current and
        removed when it leaves, which is what restarts the animation on the
        next pass without remounting the image.
      */}
      {chapters.slice(0, count).map((photo, position) => {
        const current = position === index;
        if (!current && !warm && position !== 0) return null;
        return (
          <span
            key={photo.src}
            /*
              Only the slide on screen is exposed. All of them are mounted so
              the cross-fade never waits on a network request, but a reader on a
              screen reader would otherwise be handed a description of every
              picture, all but one of which are at opacity 0.
            */
            aria-hidden={current ? undefined : true}
            className={cn(
              "absolute inset-0 -z-10 transition-opacity duration-[1600ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
              current ? "opacity-100" : "opacity-0",
            )}
          >
            <span
              className={cn(
                "absolute inset-0 block scale-[1.02]",
                current && "animate-hero-drift",
              )}
            >
              <Image
                src={photo.src}
                alt={current ? photoAlt(dict, photo.altKey) : ""}
                fill
                priority={position === 0}
                /*
                  Quality 90 rather than the default 75: this is the one
                  photograph on the site shown edge to edge, and AVIF keeps it
                  lighter than the old 75 WebP was.

                  The sizes are for object-cover, not for the width. On any
                  window taller than 16:9 -- every phone held upright -- the
                  photograph is cropped to the height, so it is drawn at
                  177.78vh wide, not 100vw. Asking for 100vw handed an upright
                  phone a 1200 by 675 file stretched to fill an 800 pixel tall
                  screen, which is the blur the client saw.
                */
                quality={90}
                sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
                draggable={false}
                className="object-cover"
                style={{ objectPosition: photo.position ?? "center" }}
              />
            </span>
          </span>
        );
      })}

      <span aria-hidden className="absolute inset-0 -z-10 bg-scrim-hero" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pb-24 sm:pt-40
          [@media(max-height:740px)_and_(max-width:639px)]:pb-12 [@media(max-height:740px)_and_(max-width:639px)]:pt-14
          sm:[@media(max-height:780px)]:pt-24 sm:[@media(max-height:780px)]:pb-16">
        {/*
          Keyed on the index, so React throws the copy away and builds it again
          when the slide turns over, and the entrance replays from the start.
        */}
        <HeroCopy
          key={index}
          instant={!turned}
          heading={slide.heading}
          lede={slide.lede}
          showPrice={chapter.price}
          fromLabel={dict.hero.factFrom}
          perPersonLabel={dict.packages.perPerson}
          cheapest={cheapest}
          locale={locale}
        />

        {/*
          The four facts, and the reason they sit here rather than under the
          buttons. Three chapters share the trip's own facilities; the rooms
          chapter lists what the room has, because "coffee break" under a
          photograph of a bed would be a promise about the wrong thing.

          This is what the operator is actually selling against the other boats
          on the same beach, so it is read before the reader is offered a way to
          leave the screen. Directly under the starting price, it also makes the
          pairing the copy is really making -- this is the rate, and this is what
          the rate comes with -- instead of leaving the price to stand alone and
          the facilities to trail after the call to action as a footnote. Set
          under the buttons at 13px they read as small print, which is precisely
          the complaint.

          Outside the keyed copy block on purpose: the trip's four belong to no
          single chapter of the morning, so they hold still while the headline
          and the photograph turn over every ten seconds.

          No entrance on them, for the same reason the buttons have none. A
          hidden starting state this far down the stage buys little and costs
          the background-tab risk the rest of this file is written around.

          Icon and label, no pill and no rule above or below. A badge would read
          as a template, and a hairline over a photograph has to be translucent,
          which is the glassy edge the palette was rebuilt to remove. The block
          separates by size and air instead.

          The four entries and their order are the client's, set in
          `heroHighlights`. The labels are short and unqualified on purpose —
          the conditions on pickup and on the meal are read in full on the
          pricing page, not squeezed in beside a starting price.
        */}
        <ul
          className="mt-6 grid max-w-2xl grid-cols-2 gap-x-5 gap-y-3
            sm:mt-7 sm:flex sm:max-w-none sm:flex-wrap sm:gap-x-9 sm:gap-y-3
            [@media(max-height:740px)_and_(max-width:639px)]:mt-4 [@media(max-height:740px)_and_(max-width:639px)]:gap-y-2"
        >
          {highlights.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-2.5 text-[15px] font-medium leading-[1.35]
                text-foam sm:items-center sm:text-[17px]
                [@media(max-height:740px)_and_(max-width:639px)]:text-[13.5px]"
            >
              {/* Aqua, which is the site's mark colour for anything carried on deep water. */}
              <Glyph
                name={item.icon}
                size={20}
                className="mt-[0.1em] text-shallow sm:mt-0"
              />
              <span>
                {
                  dict.hero.highlights[
                    item.id as keyof typeof dict.hero.highlights
                  ]
                }
              </span>
            </li>
          ))}
        </ul>

        {/*
          The two buttons belong to the chapter, not to the stage.

          Each chapter ends on a different question, so it has to offer the
          answer to that question: the experience chapter ends on a price and
          offers to build one, the journey chapter ends on a 05.45 meeting point
          and offers the itinerary, the ethics chapter offers the page where
          that is explained at length, and the rooms chapter offers the rooms. A
          fixed pair of buttons under all of them left most chapters arguing something and then pointing somewhere
          else.

          Deliberately outside the keyed copy block even though the labels turn
          over with it. Inside, they would remount every ten seconds and need a
          hidden starting state to enter from, which is the background-tab risk
          the rest of this file is written around -- and a call to action that
          might not paint is worse than one that simply changes. React swaps the
          text and the href in place; nothing here animates.
        */}
        <div
          className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8
            [@media(max-height:740px)_and_(max-width:639px)]:mt-4"
        >
          <ActionLink
            href={destination(chapter.primary)}
            size="lg"
            icon="ArrowRight"
            variant="onPhoto"
          >
            {slide.primaryCta}
          </ActionLink>
          <ActionLink
            href={destination(chapter.secondary)}
            variant="onDark"
            size="lg"
            external={"whatsapp" in chapter.secondary}
          >
            {slide.secondaryCta}
          </ActionLink>
        </div>

        {/*
          Which of the four is playing, and a way to pick one. It sits centred
          against the foot of the whole stage rather than in the copy column, so
          it is read as belonging to the photograph behind it, and being taken
          out of the flow means it cannot push the copy around on a short window.

          The button is a 24 by 44 hit area around a small dot, so the target
          clears the minimum without the dot having to be large.
        */}
        <ul
          className="absolute inset-x-0 bottom-5 flex items-center justify-center sm:bottom-7
            [@media(max-height:740px)_and_(max-width:639px)]:bottom-1"
        >
          {slides.slice(0, count).map((entry, position) => (
            <li key={entry.heading}>
              <button
                type="button"
                onClick={() => show(position)}
                aria-label={`${dict.hero.slideLabel} ${position + 1}`}
                aria-current={position === index ? "true" : undefined}
                className="group flex h-11 w-6 cursor-pointer items-center justify-center"
              >
                <span
                  className={cn(
                    "block size-2.5 rounded-full",
                    "transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
                    position === index
                      ? "scale-125 bg-shallow"
                      : "bg-foam/40 group-hover:scale-125 group-hover:bg-foam/75",
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * The words of one slide.
 *
 * The entrance is driven by animation frames, and frames are not scheduled
 * while the tab sits in the background. A slide that turned over there would
 * leave the words parked under their masks, and a headline that never paints
 * is the worst thing this screen can do.
 *
 * So the copy is a motion element only for as long as its entrance lasts. A
 * timer, which does run in a background tab, flips `settled` a beat later and
 * the copy is plain text from then on: whatever became of the frames, the words
 * are on the screen. The flag starts false on its own because the parent mounts
 * this fresh for every slide, so nothing has to reset it.
 */
function HeroCopy({
  instant,
  heading,
  lede,
  showPrice,
  fromLabel,
  perPersonLabel,
  cheapest,
  locale,
}: {
  /** Paint settled from the start: the first slide of a fresh load. */
  instant: boolean;
  heading: string;
  lede: string;
  showPrice: boolean;
  fromLabel: string;
  perPersonLabel: string;
  cheapest: number;
  locale: Locale;
}) {
  const [settled, setSettled] = useState(instant);

  useEffect(() => {
    if (instant) return;
    const timer = window.setTimeout(() => setSettled(true), 1400);
    return () => window.clearTimeout(timer);
  }, [instant]);

  const words = heading.split(" ");

  // Held in one place so the entering and the settled branch cannot drift.
  const ledeClass =
    "js-anim mt-4 max-w-xl text-pretty text-[16px] leading-[1.6] text-foam/80 sm:mt-5 sm:text-[18px] " +
    "[@media(max-height:740px)_and_(max-width:639px)]:mt-3 [@media(max-height:740px)_and_(max-width:639px)]:text-[14px] [@media(max-height:740px)_and_(max-width:639px)]:leading-[1.45]";
  const priceClass =
    "js-anim mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[16px] text-foam/70 sm:mt-5 sm:text-[18px] " +
    "[@media(max-height:740px)_and_(max-width:639px)]:mt-3";

  const priceLine = (
    <>
      <span>{fromLabel}</span>
      <Price
        amountIdr={cheapest}
        currency={defaultCurrency(locale)}
        size="md"
        className="text-foam"
      />
      <span>{perPersonLabel}</span>
    </>
  );

  return (
    <div className="max-w-3xl">
      <m.h1
        initial="hidden"
        animate="shown"
        variants={line}
        className="font-display text-[clamp(2.1rem,5.4vw,4.5rem)] leading-[1.05] text-balance
          [@media(max-height:740px)_and_(max-width:639px)]:text-[1.7rem]"
      >
        {words.map((text, position) => {
          /*
            The mask is an inline block and a plain trailing space collapses at
            its edge, so the words would set solid. A non-breaking space is the
            one that survives the box.
          */
          const body = (
            <>
              {text}
              {position < words.length - 1 ? " " : null}
            </>
          );

          return (
            <span
              key={`${text}-${position}`}
              className={cn(
                "inline-block pb-[0.25em] -mb-[0.25em] align-bottom",
                settled ? "overflow-visible" : "overflow-hidden",
              )}
            >
              {settled ? (
                <span className="inline-block">{body}</span>
              ) : (
                <m.span variants={word} className="js-anim inline-block">
                  {body}
                </m.span>
              )}
            </span>
          );
        })}
      </m.h1>

      {settled ? (
        <p className={ledeClass}>{lede}</p>
      ) : (
        <m.p
          initial="hidden"
          animate="shown"
          variants={fadeLede}
          className={ledeClass}
        >
          {lede}
        </m.p>
      )}

      {/*
        The cheapest seat, set as a line of copy rather than a figure in a strip
        of statistics. It reads at the size of the sentence above it, with only
        the number stepping up into the display face, so the hero ends on a
        price the eye can land on instead of a data label.

        Only the chapter that is actually making the offer carries it. On the
        other two the line is not rendered at all rather than hidden, so it
        cannot be read out by a screen reader on a chapter that is arguing the
        schedule or the ethics of the trip.
      */}
      {showPrice ? (
        settled ? (
          <p className={priceClass}>{priceLine}</p>
        ) : (
          <m.p
            initial="hidden"
            animate="shown"
            variants={fadePrice}
            className={priceClass}
          >
            {priceLine}
          </m.p>
        )
      ) : null}
    </div>
  );
}
