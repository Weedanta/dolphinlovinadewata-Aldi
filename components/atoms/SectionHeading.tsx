import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";
import { Stack } from "./Stack";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  lede?: string;
  level?: 1 | 2 | 3;
  onDark?: boolean;
  className?: string;
};

const levels = {
  1: "text-[clamp(2.6rem,6.2vw,4.75rem)] leading-[0.96]",
  2: "text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.02]",
  3: "text-[clamp(1.35rem,2.1vw,1.75rem)] leading-[1.14]",
};

export function SectionHeading({
  eyebrow,
  title,
  lede,
  level = 2,
  onDark = false,
  className,
}: SectionHeadingProps) {
  const Tag = (["h1", "h2", "h3"] as const)[level - 1];
  return (
    <Stack gap="sm" className={cn("max-w-2xl", className)}>
      {eyebrow ? <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow> : null}
      <Tag className={cn("font-display text-balance", levels[level])}>
        {title}
      </Tag>
      {lede ? (
        <p
          className={cn(
            "max-w-xl text-pretty text-[17px] leading-relaxed",
            onDark ? "text-foam/70" : "text-ink-soft",
          )}
        >
          {lede}
        </p>
      ) : null}
    </Stack>
  );
}
