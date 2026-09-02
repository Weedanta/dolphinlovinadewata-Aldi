/**
 * Visible only once focused, so a keyboard user can jump past the header
 * instead of tabbing through the whole navigation on every page.
 */
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#content"
      className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[60] focus-visible:inline-flex focus-visible:min-h-11 focus-visible:items-center focus-visible:rounded-full focus-visible:bg-ink focus-visible:px-5 focus-visible:text-foam"
    >
      {label}
    </a>
  );
}
