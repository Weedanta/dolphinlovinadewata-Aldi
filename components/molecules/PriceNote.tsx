import { Glyph } from "@/components/atoms/Glyph";

/**
 * The one line of small print under the prices, with the way to ask about it
 * sitting right beside it rather than at the far end of the page.
 */
export function PriceNote({
  children,
  href,
  actionLabel,
}: {
  children: React.ReactNode;
  href: string;
  actionLabel: string;
}) {
  return (
    <aside className="flex flex-col gap-4 rounded-[var(--radius-soft)] bg-foam-warm px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-start gap-3 text-[13px] leading-relaxed text-ink-soft">
        <Glyph name="Info" size={18} className="mt-0.5 text-tide" />
        <span>{children}</span>
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-white px-5 text-[13.5px] font-semibold text-ink shadow-float transition-colors duration-300 hover:bg-tide hover:text-white sm:self-auto"
      >
        <Glyph name="MessageCircle" size={17} />
        <span>{actionLabel}</span>
        <Glyph name="ArrowRight" size={15} />
      </a>
    </aside>
  );
}
