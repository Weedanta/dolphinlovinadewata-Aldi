"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Glyph } from "@/components/atoms/Glyph";
import { PackageCard } from "@/components/organisms/PackageCard";
import type { Currency, Locale, TourPackage } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";

/**
 * Everything about one package, opened from its compact card: the price bands,
 * both clock times, what is and is not included, and the button to book it.
 *
 * A native modal dialog, so focus is trapped, Escape closes it and the rest of
 * the page is inert without any of that being rebuilt by hand. The panel is
 * only mounted while open, so there is no hidden starting state in the server
 * HTML and nothing here needs the `js-anim` guard.
 */
export function PackageDetailDialog({
  pkg,
  dict,
  locale,
  currency,
  open,
  onClose,
}: {
  pkg: TourPackage;
  dict: Dictionary;
  locale: Locale;
  currency: Currency;
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) return;

    // The page behind stays put while the reader scrolls the panel.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // A press on the backdrop lands on the dialog itself, never on the panel.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-label={pkg.name[locale]}
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto overscroll-contain bg-transparent p-0 backdrop:bg-abyss/75"
    >
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="relative"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.packages.closeDetails}
            className="absolute right-5 top-5 z-10 flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-lift transition-transform duration-300 hover:scale-105"
          >
            <Glyph name="X" size={20} />
          </button>
          <PackageCard pkg={pkg} dict={dict} locale={locale} currency={currency} />
        </motion.div>
      ) : null}
    </dialog>
  );
}
