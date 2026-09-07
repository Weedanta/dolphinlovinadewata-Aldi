/**
 * One question of the booking flow, and the only one on screen at a time.
 *
 * It used to be a numbered row in a column of five, carrying its own step
 * caption and a chip repeating your answer. Both of those now belong to the
 * rail above it, which can say where you are in a way a single panel cannot,
 * so the panel is left with the thing it is actually for: the question, one
 * line on why it is being asked, and the controls that answer it.
 */
export function BookingStep({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[var(--radius-shell)] bg-foam-warm p-1.5 shadow-float">
      <div className="rounded-[var(--radius-core)] bg-white p-6 sm:p-7">
        {/*
          The header is centred over controls that are not. That is deliberate:
          the question is the one line every reader looks at, so it sits on the
          middle of the column with the rail above it, while the cards, the
          calendar and the rows underneath stay left aligned, which is the only
          way a list of prices stays scannable.
        */}
        <header className="mx-auto max-w-md text-center">
          <h2 className="font-display text-[1.5rem] leading-tight">{title}</h2>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft">
            {hint}
          </p>
        </header>

        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
