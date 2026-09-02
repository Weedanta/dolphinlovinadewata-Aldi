import { cn } from "@/lib/cn";

export type Tone = "foam" | "shallow" | "abyss" | "tide" | "lagoon";

type SectionProps = {
  children: React.ReactNode;
  tone?: Tone;
  id?: string;
  size?: "default" | "tight" | "loose";
  /** Fills the remaining viewport height on pages with a single short section. */
  grow?: boolean;
  className?: string;
};

/*
  The page alternates between paper, sand and deep water. The middle tone used
  to be a pale mint at 70% opacity, which barely registered against the paper
  either side of it; sand is a real step down in brightness, so a section now
  actually reads as a separate band.
*/
const tones: Record<Tone, string> = {
  foam: "bg-foam text-ink",
  lagoon: "bg-lagoon text-ink",
  shallow: "bg-foam-warm text-ink",
  abyss: "bg-lagoon-deep text-foam",
  tide: "bg-tide text-foam",
};

/* The page breathes. Nothing under py-16, and the default runs to py-32. */
const sizes = {
  tight: "py-16 sm:py-20",
  default: "py-20 sm:py-28 lg:py-32",
  loose: "py-24 sm:py-36 lg:py-44",
};

export function Section({
  children,
  tone = "foam",
  id,
  size = "default",
  grow = false,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        tones[tone],
        sizes[size],
        grow && "flex-1",
        className,
      )}
    >
      {children}
    </section>
  );
}
