"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, type Variants } from "motion/react";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Glyph } from "@/components/atoms/Glyph";
import { Price } from "@/components/atoms/Price";
import { heroHighlights } from "@/content/facilities";
import { heroSlides } from "@/content/gallery";
import { packages } from "@/content/packages";
import type { Locale } from "@/content/types";
import { photoAlt } from "@/lib/altText";
import { defaultCurrency, type Dictionary } from "@/lib/i18n";
import { lowestRate } from "@/lib/pricing";
import { href } from "@/lib/routes";
import { cn } from "@/lib/cn";

/** Ten seconds a slide, which is the figure the client asked for. */
const HOLD_MS = 10_000;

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
 * The three slides are three chapters of the same morning, so the picture and
 * the words always agree with each other. Swapping only the image would leave
 * a headline about a sunrise sitting over a photograph of a reef.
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

  const slides = dict.hero.slides;
  const count = Math.min(slides.length, heroSlides.length);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % count),
      HOLD_MS,
    );
    return () => window.clearTimeout(timer);
  }, [index, count]);

  const slide = slides[index];
  const cheapest = Math.min(...packages.map((pkg) => lowestRate(pkg.tiers)));

  return (
    <section
      className="relative isolate -mt-[4.75rem] flex h-screen max-h-[100svh] flex-col
        justify-end overflow-hidden bg-abyss text-foam"
    >
      {/*
        All three photographs are mounted at once and cross-faded. The active
        one also drifts: the class is added when the slide becomes current and
        removed when it leaves, which is what restarts the animation on the
        next pass without remounting the image.
      */}
      {heroSlides.slice(0, count).map((photo, position) => {
        const current = position === index;
        return (
          <span
            key={photo.src}
            /*
              Only the slide on screen is exposed. All three are mounted so the
              cross-fade never waits on a network request, but a reader on a
              screen reader would otherwise be handed three descriptions of a
              picture, two of which are at opacity 0.
            */
            aria-hidden={current ? undefined : true}
            className={cn(
              "absolute inset-0 -z-10 transition-opacity duration-[1600ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
              current ? "opacity-100" : "opacity-0",
            )}
          >
            <span
              className={cn(
                "absolute inset-0 block scale-[1.08]",
                current && "animate-hero-drift",
              )}
            >
              <Image
                src={photo.src}
                alt={current ? photoAlt(dict, photo.altKey) : ""}
                fill
                priority={position === 0}
                sizes="100vw"
                draggable={false}
                className="object-cover object-center"
              />
            </span>
          </span>
        );
      })}

      <span aria-hidden className="absolute inset-0 -z-10 bg-scrim-hero" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-24 sm:px-8 sm:pb-24 sm:pt-40">
        {/*
          Keyed on the index, so React throws the copy away and builds it again
          when the slide turns over, and the entrance replays from the start.
        */}
        <HeroCopy
          key={index}
          heading={slide.heading}
          lede={slide.lede}
          fromLabel={dict.hero.factFrom}
          perPersonLabel={dict.packages.perPerson}
          cheapest={cheapest}
          locale={locale}
        />

        <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
          <ActionLink
            href={href(locale, "booking")}
            size="lg"
            icon="ArrowRight"
            variant="onPhoto"
          >
            {dict.hero.primaryCta}
          </ActionLink>
          <ActionLink
            href={href(locale, "packages")}
            variant="onDark"
            size="lg"
          >
            {dict.hero.secondaryCta}
          </ActionLink>
        </div>

        {/*
          The four facilities, under the buttons, and deliberately outside the
          keyed copy block: they do not belong to any one chapter of the
          morning, so they stay put while the headline and the photograph turn
          over. That gives the eye one thing on this screen that is holding
          still, and it means nothing here replays an entrance every ten
          seconds.

          There is no entrance on them at all, for the same reason the buttons
          above have none. A hidden starting state on a row this far down the
          stage buys very little and costs the background-tab risk the rest of
          this file is written around.

          Icon and label, no pill. A badge here would read as a template, and
          the labels carry their own conditions anyway: pickup is free "around
          Lovina" because it is charged from Seririt outward, and the shower is
          "at basecamp" because it is a fact about the place rather than a line
          in the 75k open trip. That is what lets them sit directly beneath the
          starting price without qualifying it away.
        */}
        <ul
          className="mt-5 grid max-w-2xl grid-cols-2 gap-x-5 gap-y-2.5
            sm:mt-7 sm:flex sm:max-w-none sm:flex-wrap sm:gap-x-8 sm:gap-y-3"
        >
          {heroHighlights.map((item) => (
            <li
              key={item.id}
              className="flex items-start gap-2 text-[13px] leading-[1.3]
                text-foam/85 sm:items-center sm:gap-2.5 sm:text-[15px]"
            >
              <Glyph
                name={item.icon}
                size={18}
                className="mt-[0.15em] text-shallow sm:mt-0"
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
          Which of the three is playing, and a way to pick one. It sits centred
          against the foot of the whole stage rather than in the copy column, so
          it is read as belonging to the photograph behind it, and being taken
          out of the flow means it cannot push the copy around on a short window.

          The button is a 24 by 44 hit area around a small dot, so the target
          clears the minimum without the dot having to be large.
        */}
        <ul className="absolute inset-x-0 bottom-5 flex items-center justify-center sm:bottom-7">
          {slides.slice(0, count).map((entry, position) => (
            <li key={entry.heading}>
              <button
                type="button"
                onClick={() => setIndex(position)}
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
  heading,
  lede,
  fromLabel,
  perPersonLabel,
  cheapest,
  locale,
}: {
  heading: string;
  lede: string;
  fromLabel: string;
  perPersonLabel: string;
  cheapest: number;
  locale: Locale;
}) {
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  const words = heading.split(" ");

  // Held in one place so the entering and the settled branch cannot drift.
  const ledeClass =
    "js-anim mt-4 max-w-xl text-pretty text-[16px] leading-[1.6] text-foam/80 sm:mt-5 sm:text-[18px]";
  const priceClass =
    "js-anim mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[16px] text-foam/70 sm:mt-5 sm:text-[18px]";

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
      <motion.h1
        initial="hidden"
        animate="shown"
        variants={line}
        className="font-display text-[clamp(2.1rem,5.4vw,4.5rem)] leading-[1.05] text-balance"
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
                <motion.span variants={word} className="js-anim inline-block">
                  {body}
                </motion.span>
              )}
            </span>
          );
        })}
      </motion.h1>

      {settled ? (
        <p className={ledeClass}>{lede}</p>
      ) : (
        <motion.p
          initial="hidden"
          animate="shown"
          variants={fadeLede}
          className={ledeClass}
        >
          {lede}
        </motion.p>
      )}

      {/*
        The cheapest seat, set as a line of copy rather than a figure in a strip
        of statistics. It reads at the size of the sentence above it, with only
        the number stepping up into the display face, so the hero ends on a
        price the eye can land on instead of a data label.
      */}
      {settled ? (
        <p className={priceClass}>{priceLine}</p>
      ) : (
        <motion.p
          initial="hidden"
          animate="shown"
          variants={fadePrice}
          className={priceClass}
        >
          {priceLine}
        </motion.p>
      )}
    </div>
  );
}
