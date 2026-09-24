import { cn } from "@/lib/cn";

/**
 * The frame of every page beside the sidebar: a title, a line under it, an
 * optional action on the right (the "add" button on a list), then the content.
 */
export function AdminPage({
  title,
  lede,
  action,
  back,
  narrow = false,
  children,
}: {
  title: string;
  lede?: string;
  action?: React.ReactNode;
  /** A link above the title, back to the list an edit page came from. */
  back?: React.ReactNode;
  narrow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full flex-col gap-8 px-4 py-6 sm:px-8 lg:py-10",
        narrow ? "max-w-3xl" : "max-w-5xl",
      )}
    >
      <div className="flex flex-col gap-4">
        {back}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex max-w-2xl flex-col gap-1.5">
            <h1 className="font-display text-[clamp(1.7rem,4vw,2.3rem)] leading-tight">{title}</h1>
            {lede ? <p className="text-[14.5px] leading-relaxed text-ink-soft">{lede}</p> : null}
          </div>
          {action}
        </div>
      </div>
      {children}
    </div>
  );
}
