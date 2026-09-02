import Image from "next/image";
import { cn } from "@/lib/cn";

type PhotoStageProps = {
  children: React.ReactNode;
  /** The photograph that becomes the ground for the whole screen. */
  src: string;
  /**
   * What the photograph shows. It is a real description rather than an empty
   * string because on this page the picture is not decoration around content:
   * it is the only thing on the screen other than a column of links, so a
   * reader who cannot see it is otherwise told nothing about where they are.
   */
  alt: string;
  className?: string;
};

/**
 * A section whose ground is a photograph rather than a colour, filling the
 * window and centring whatever is put on it.
 *
 * This is not the hero. The hero anchors its copy to the lower left of a
 * changing picture; this holds one still photograph and a single column down
 * the middle of it, which is what a link hub wants.
 *
 * The picture and its scrim are fixed to the viewport rather than stretched
 * over the section. Stretched, a column two screens long scales the photograph
 * to two screens as well and the animal is cropped down to a patch of grey
 * flank. Fixed, the frame is composed once and the cards travel over it.
 *
 * The height is a minimum, not a fixed value, because the column grows with
 * however many links the hub is carrying. svh rather than vh so the last card
 * is not left under a phone's address bar.
 */
export function PhotoStage({ children, src, alt, className }: PhotoStageProps) {
  return (
    <section
      className={cn(
        "relative isolate flex min-h-svh flex-1 flex-col justify-center",
        "bg-abyss py-16 text-foam sm:py-20",
        className,
      )}
    >
      {/*
        A fixed element's containing block is the viewport, so this is one
        screen of photograph no matter how long the page above it runs.
      */}
      <span className="fixed inset-0 -z-20 block">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="100vw"
          draggable={false}
          className="object-cover object-center"
        />
      </span>
      <span aria-hidden className="fixed inset-0 -z-10 bg-scrim-hub" />
      {children}
    </section>
  );
}
