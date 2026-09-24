"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { SignOutForm } from "./AdminNav";

export const ADMIN_SECTIONS: { href: string; label: string; icon: GlyphName }[] = [
  { href: "/admin/packages", label: "Paket", icon: "Sailboat" },
  { href: "/admin/add-ons", label: "Add-on", icon: "Star" },
  { href: "/admin/pickups", label: "Area jemput", icon: "MapPin" },
];

function NavItems({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Admin">
      <ul className="flex flex-col gap-1.5">
        {ADMIN_SECTIONS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-12 items-center gap-3 rounded-2xl px-4 text-[14.5px] font-semibold transition-colors duration-300",
                  active ? "bg-tide text-white" : "text-foam/75 hover:bg-abyss-soft hover:text-foam",
                )}
              >
                <Glyph name={item.icon} size={19} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Footer({ email }: { email: string }) {
  return (
    <div className="flex flex-col gap-3 border-t-2 border-line-dark pt-5">
      <span className="truncate px-4 text-[13px] text-foam/65" title={email}>
        {email}
      </span>
      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 items-center gap-2 rounded-2xl px-4 text-[14px] font-semibold text-foam/75 transition-colors duration-300 hover:bg-abyss-soft hover:text-foam"
      >
        <Glyph name="ArrowUpRight" size={17} />
        Lihat situs
      </a>
      <SignOutForm className="w-full" />
    </div>
  );
}

const Brand = () => (
  <Link href="/admin/packages" className="font-display text-[1.15rem] text-foam">
    {site.shortName}
    <span className="ml-2 align-middle text-[11px] font-semibold uppercase tracking-wider text-shallow">
      Admin
    </span>
  </Link>
);

/**
 * The panel's navigation. On a wide screen it is a column pinned to the left
 * edge; on a phone it folds into a bar across the top whose menu button slides
 * the same column in over the page. The drawer closes as soon as one of its links is pressed.
 */
export function AdminSidebar({ email }: { email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      {/* Wide screens: a fixed column. */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-8 bg-abyss px-4 py-6 text-foam lg:flex">
        <div className="px-4">
          <Brand />
        </div>
        <div className="flex-1">
          <NavItems pathname={pathname} />
        </div>
        <Footer email={email} />
      </aside>

      {/* Phones and tablets: a top bar and a drawer. */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-abyss px-4 py-3 text-foam lg:hidden">
        <Brand />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka menu"
          aria-expanded={open}
          className="flex size-11 items-center justify-center rounded-full bg-abyss-soft"
        >
          <Glyph name="Menu" size={20} />
        </button>
      </header>

      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-40 lg:hidden">
            <motion.button
              type="button"
              aria-label="Tutup menu"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-abyss/60"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col gap-8 bg-abyss px-4 py-5 text-foam"
            >
              <div className="flex items-center justify-between pl-4">
                <Brand />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup menu"
                  className="flex size-11 items-center justify-center rounded-full bg-abyss-soft"
                >
                  <Glyph name="X" size={20} />
                </button>
              </div>
              <div className="flex-1">
                <NavItems pathname={pathname} onNavigate={() => setOpen(false)} />
              </div>
              <Footer email={email} />
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
