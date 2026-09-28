"use client";

import { Cluster } from "@/components/atoms/Cluster";
import { Glyph } from "@/components/atoms/Glyph";
import { Stack } from "@/components/atoms/Stack";

/**
 * Plus and minus rather than a number field, because on a phone this is a
 * one-thumb decision and a keyboard should not have to appear for it.
 */
export function PaxStepper({
  label,
  hint,
  value,
  min = 0,
  max = 20,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
}) {
  return (
    <Cluster
      justify="between"
      align="center"
      gap="md"
      className="border-t border-line py-5"
    >
      <Stack gap="none">
        <span className="text-[15px]">{label}</span>
        {hint ? <span className="text-xs text-ink-soft">{hint}</span> : null}
      </Stack>

      <Cluster gap="xs" wrap={false}>
        <StepButton
          onClick={() => onChange(value - 1)}
          disabled={value <= min}
          label={`${label} minus`}
          icon="Minus"
        />
        <span className="w-8 text-center font-mono text-base tabular-nums">
          {value}
        </span>
        <StepButton
          onClick={() => onChange(value + 1)}
          disabled={value >= max}
          label={`${label} plus`}
          icon="Plus"
        />
      </Cluster>
    </Cluster>
  );
}

function StepButton({
  onClick,
  disabled,
  label,
  icon,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  icon: "Plus" | "Minus";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-foam-warm text-ink transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-tide hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 disabled:active:scale-100"
    >
      <Glyph name={icon} size={16} />
    </button>
  );
}
