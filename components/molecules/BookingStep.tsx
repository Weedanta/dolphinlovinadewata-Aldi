import { Glyph } from "@/components/atoms/Glyph";
import { cn } from "@/lib/cn";

/**
 * One numbered step of the booking flow.
 *
 * The old page ran four unlabelled blocks down a column with a small caption
 * over each, so nothing told you how many decisions were left or what you had
 * already answered. A step now states its number, says in one line why it is
 * being asked, and prints your answer back on its own row: the disc turns
 * solid and takes a tick the moment the step is satisfied, so the column can
 * be read at a glance from the top.
 */
export function BookingStep({
  step,
  title,
  hint,
  answer,
  optional,
  optionalLabel,
  stepLabel,
  done = false,
  children,
}: {
  step: number;
  title: string;
  hint: string;
  /** The current choice, printed back to the traveller. */
  answer?: string;
  optional?: boolean;
  optionalLabel: string;
  stepLabel: string;
  done?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className="rounded-[var(--radius-shell)] bg-foam-warm p-1.5 shadow-float">
      <section className="rounded-[var(--radius-core)] bg-white p-6 sm:p-7">
        <header className="flex flex-wrap items-start gap-4">
          <span
            aria-hidden
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-full font-mono text-[15px] tabular-nums",
              "transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
              done ? "bg-tide text-white" : "bg-foam-warm text-ink-soft",
            )}
          >
            {done ? <Glyph name="Check" size={18} /> : step}
          </span>

          <div className="min-w-[12rem] flex-1">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-soft/80">
              {stepLabel} {step}
              {optional ? ` · ${optionalLabel}` : ""}
            </p>
            <h2 className="mt-1 font-display text-[1.45rem] leading-tight">
              {title}
            </h2>
            <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">
              {hint}
            </p>
          </div>

          {/*
            The chip carries the state as well as the wording. Filled once the
            step is answered, and a quiet sand tag while it is still open, so a
            column of steps reads as a progress bar without one being drawn.

            Its corner is the soft radius rather than a full round. At one line
            the two are indistinguishable, but a full round on an answer that
            wraps swells into a speech balloon, which is what the longest
            package names and the add-on step used to produce. Two lines is the
            ceiling, and the shape holds at both.
          */}
          {answer ? (
            <p
              className={cn(
                "line-clamp-2 max-w-[16rem] rounded-[var(--radius-soft)] px-4 py-2 text-right text-[13px] font-semibold leading-tight",
                done ? "bg-tide text-white" : "bg-foam-warm text-ink-soft",
              )}
            >
              {answer}
            </p>
          ) : null}
        </header>

        <div className="mt-6">{children}</div>
      </section>
    </li>
  );
}
