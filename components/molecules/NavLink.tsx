"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * A nav item inside the floating rail.
 *
 * The current page is marked by a filled capsule rather than an underline,
 * because the rail is itself a pill and a rule underneath the label would cut
 * across it. The capsule is a shared layout element, so moving between pages
 * slides it across the rail instead of redrawing it in place.
 */
export function NavLink({
  href,
  children,
  onDark = false,
}: {
  href: string;
  children: React.ReactNode;
  onDark?: boolean;
}) {
  const pathname = usePathname();

  /*
    The prefix test is there so a nested route still lights its parent, but the
    home link is the locale root: `/id` is a prefix of `/id/package` and of
    every other page, so Beranda sat lit on all five of them. A link with a
    single segment is that root, and it has to match exactly.
  */
  const isLocaleRoot = href.split("/").filter(Boolean).length <= 1;
  const active =
    pathname === href || (!isLocaleRoot && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-4 text-[14px]",
        "transition-colors duration-300",
        active ? "font-semibold" : "font-normal",
        onDark
          ? active
            ? "text-foam"
            : "text-foam/60 hover:text-foam"
          : active
            ? "text-ink"
            : "text-ink-soft hover:text-ink",
      )}
    >
      {active ? (
        <motion.span
          layoutId={`nav-capsule-${onDark ? "dark" : "light"}`}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          className={cn(
            "absolute inset-0 rounded-full",
            onDark ? "bg-foam/12" : "bg-ink/[0.06]",
          )}
        />
      ) : null}
      <span className="relative">{children}</span>
    </Link>
  );
}
