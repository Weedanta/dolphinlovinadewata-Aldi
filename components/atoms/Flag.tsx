import { useId } from "react";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * A round flag for a language: the Merah Putih for Indonesian, the Union Jack
 * for English. Flag colours are the flags' own, not the site palette, which is
 * why they are the one place a hex sits in a component.
 */
export function Flag({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const clipId = useId();

  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-5 overflow-hidden rounded-full shadow-[0_1px_2px_rgb(4_24_46/0.25)]",
        className,
      )}
    >
      {locale === "id" ? (
        <svg viewBox="0 0 2 2" className="size-full" preserveAspectRatio="none">
          <rect width="2" height="1" fill="#CE1126" />
          <rect y="1" width="2" height="1" fill="#FFFFFF" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 60 30"
          className="size-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <clipPath id={clipId}>
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
          </clipPath>
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
          <path
            d="M0,0 L60,30 M60,0 L0,30"
            clipPath={`url(#${clipId})`}
            stroke="#C8102E"
            strokeWidth="4"
          />
          <path d="M30,0 v30 M0,15 h60" stroke="#FFFFFF" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
        </svg>
      )}
    </span>
  );
}
