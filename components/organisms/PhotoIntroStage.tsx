import Image from "next/image";
import { Container } from "@/components/atoms/Container";

/**
 * The opening of an inner page: a photograph under a deep water wash, the
 * title and lede over it, and a wave where the picture gives way to the paper
 * below. Each page passes its own photograph so the routes do not all open on
 * the same picture.
 *
 * It sits under the floating header, pulled up by the header's height so the
 * picture runs to the top edge.
 */
export function PhotoIntroStage({
  title,
  lede,
  src,
  position = "center",
}: {
  title: string;
  lede: string;
  src: string;
  /** CSS object-position, to keep the subject of the picture in frame. */
  position?: string;
}) {
  return (
    <section className="relative isolate -mt-[4.75rem] overflow-hidden bg-abyss text-foam">
      <Image
        src={src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: position }}
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-scrim-intro" />

      {/*
        No entrance on the title. It is the page's largest paint, and a Reveal
        ships it from the server at opacity 0, so the browser could not paint it
        until the script had hydrated and the spring had played. Lighthouse
        counted all of that as LCP render delay.
      */}
      <Container width="wide">
        <div className="pb-28 pt-32 sm:pb-36 sm:pt-40 lg:pb-40">
          <div className="flex max-w-2xl flex-col gap-4">
            <h1 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.96] text-balance">
              {title}
            </h1>
            <p className="max-w-xl text-pretty text-[16px] leading-relaxed text-foam/90 sm:text-[17px]">
              {lede}
            </p>
          </div>
        </div>
      </Container>

      {/* The shoreline: the photograph runs out into the paper of the page. */}
      <svg
        aria-hidden
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-12 w-full text-foam sm:h-16 lg:h-20"
      >
        <path
          fill="currentColor"
          d="M0,78 C220,112 420,112 640,86 C860,60 1060,20 1260,30 C1340,34 1400,46 1440,56 L1440,120 L0,120 Z"
        />
      </svg>
    </section>
  );
}
