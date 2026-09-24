import { useId } from "react";
import { Glyph } from "@/components/atoms/Glyph";
import { FieldError } from "@/components/molecules/FieldError";
import { cn } from "@/lib/cn";

/*
  The form controls of the admin panel. They wear the same tokens as the rest
  of the site: a solid ink-soft rule that turns tide on hover and focus, no
  translucent edges, and no red. An error is the deep water chip the public
  booking flow already uses, carried by a glyph and a sentence, never by colour
  alone.
*/

export const inputClass = cn(
  "min-h-12 w-full rounded-2xl border-2 border-line bg-white px-4 text-[15px] font-medium text-ink",
  "transition-colors duration-300 hover:border-tide focus:border-tide",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tide",
  "read-only:bg-foam-warm read-only:text-ink-soft read-only:hover:border-line",
  "disabled:bg-foam-warm disabled:text-ink-soft disabled:hover:border-line",
);

type Control = { id: string; describedBy: string | undefined; invalid: boolean };

/** A visible label, an optional hint, the control, and its error, wired together for assistive tech. */
export function Field({
  label,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: (control: Control) => React.ReactNode;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy =
    [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[14.5px] font-semibold">
        {label}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint ? (
        <p id={hintId} className="text-[13px] leading-snug text-ink-soft">
          {hint}
        </p>
      ) : null}
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </div>
  );
}

type InputAttributes = Pick<
  React.InputHTMLAttributes<HTMLInputElement>,
  "name" | "type" | "autoComplete" | "maxLength" | "placeholder" | "disabled" | "readOnly" | "required"
>;

export function TextField({
  label,
  hint,
  error,
  value,
  onChange,
  className,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
} & InputAttributes) {
  return (
    <Field label={label} hint={hint} error={error} className={className}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={inputClass}
          {...input}
        />
      )}
    </Field>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  value,
  onChange,
  rows = 4,
  className,
}: {
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} error={error} className={className}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn(inputClass, "py-3 leading-relaxed")}
        />
      )}
    </Field>
  );
}

/** An empty box reports NaN, which the validators reject with a message instead of quietly becoming 0. */
export function NumberField({
  label,
  hint,
  error,
  value,
  onChange,
  min,
  max,
  step,
  disabled,
  className,
}: {
  label: string;
  hint?: string;
  error?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} error={error} className={className}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          type="number"
          inputMode="numeric"
          value={Number.isNaN(value) ? "" : value}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          onChange={(event) =>
            onChange(event.target.value === "" ? Number.NaN : Number(event.target.value))
          }
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={inputClass}
        />
      )}
    </Field>
  );
}

export function SelectField<T extends string>({
  label,
  hint,
  error,
  value,
  onChange,
  options,
  disabled,
  className,
}: {
  label: string;
  hint?: string;
  error?: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
  disabled?: boolean;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} error={error} className={className}>
      {({ id, describedBy, invalid }) => (
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value as T)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn(inputClass, "cursor-pointer")}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

/**
 * An on/off switch. The state is written as words by the caller's label, and
 * the track fills with tide when on, which is the site's one "this is active"
 * colour. It is a real checkbox underneath, so it works from the keyboard.
 */
export function Toggle({
  label,
  hint,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-4",
        disabled && "cursor-not-allowed opacity-60",
      )}
    >
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "relative mt-0.5 inline-block h-7 w-12 shrink-0 rounded-full bg-line",
          "transition-colors duration-300 peer-checked:bg-tide",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-tide",
          "after:absolute after:left-1 after:top-1 after:size-5 after:rounded-full after:bg-white",
          "after:shadow-float after:transition-transform after:duration-300 peer-checked:after:translate-x-5",
        )}
      />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-[14.5px] font-semibold">{label}</span>
        {hint ? <span className="text-[13px] leading-snug text-ink-soft">{hint}</span> : null}
      </span>
    </label>
  );
}

/** One choice out of several that can all be on at once. It inverts to deep water, as the booking cards do. */
export function CheckChip({
  label,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full px-4 text-[14px] font-semibold",
        "transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-tide",
        checked ? "bg-abyss text-foam" : "bg-foam-warm text-ink hover:bg-line",
        disabled && "cursor-not-allowed opacity-60",
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "flex size-5 items-center justify-center rounded-md",
          checked ? "bg-shallow text-abyss" : "bg-white text-transparent",
        )}
      >
        <Glyph name="Check" size={13} />
      </span>
      <span>{label}</span>
    </label>
  );
}
