"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";
import { localizePath } from "@/lib/i18n";

/**
 * Two letters, and the currency follows.
 *
 * Built from links rather than a button so it works with JavaScript switched
 * off and so each language keeps its own URL, which is the whole reason the
 * locale sits in the path. The filled pill is a shared layout element, so it
 * slides between the two rather than blinking from one to the other.
 */
export function LocaleToggle({
  locale,
  onDark = false,
}: {
  locale: Locale;
  onDark?: boolean;
}) {
  const pathname = usePathname();
  const options: Locale[] = ["id", "en"];

  return (
    <div
      className={cn(
        "inline-flex rounded-full p-0.5",
        onDark
          ? "bg-foam/10 ring-1 ring-foam/15"
          : "bg-ink/[0.055] ring-1 ring-ink/[0.06]",
      )}
    >
      {options.map((option) => {
        const active = option === locale;
        return (
          <Link
            key={option}
            href={localizePath(pathname, option)}
            hrefLang={option}
            aria-current={active ? "true" : undefined}
            className={cn(
              "relative inline-flex min-h-9 min-w-11 items-center justify-center rounded-full px-2",
              "text-[12px] font-semibold uppercase tracking-[0.08em] transition-colors duration-300",
              active
                ? onDark
                  ? "text-abyss"
                  : "text-foam"
                : onDark
                  ? "text-foam/60 hover:text-foam"
                  : "text-ink-soft hover:text-ink",
            )}
          >
            {active ? (
              <motion.span
                layoutId={`locale-pill-${onDark ? "dark" : "light"}`}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className={cn(
                  "absolute inset-0 rounded-full",
                  onDark ? "bg-foam" : "bg-tide",
                )}
              />
            ) : null}
            <span className="relative">{option}</span>
          </Link>
        );
      })}
    </div>
  );
}
