"use client";

import { ActionButton } from "@/components/atoms/ActionButton";
import { Cluster } from "@/components/atoms/Cluster";
import { Glyph } from "@/components/atoms/Glyph";
import { Grid } from "@/components/atoms/Grid";
import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";
import { FieldError } from "@/components/molecules/FieldError";
import type { PriceTier } from "@/content/types";
import { formatMoney } from "@/lib/currency";
import { NumberField } from "./Field";

/**
 * Where each band starts is worked out from the one before it, and the last
 * band has no ceiling. The operator only ever types where a band ends and what
 * it costs, so a gap or an overlap between two bands cannot be drawn in the
 * first place. The validator still checks the result, because this is only the
 * form's part of that promise.
 */
function normalize(tiers: PriceTier[]): PriceTier[] {
  return tiers.map((tier, index) => {
    const last = index === tiers.length - 1;
    const minPax = index === 0 ? 1 : (tiers[index - 1].maxPax ?? tiers[index - 1].minPax) + 1;
    return { ...tier, minPax, maxPax: last ? null : (tier.maxPax ?? minPax) };
  });
}

const shown = (n: number) => (Number.isFinite(n) ? String(n) : "?");

function rangeLabel(tier: PriceTier, last: boolean): string {
  if (last) return `${shown(tier.minPax)} orang atau lebih`;
  if (tier.minPax === tier.maxPax) return `${shown(tier.minPax)} orang`;
  return `${shown(tier.minPax)} sampai ${shown(tier.maxPax ?? Number.NaN)} orang`;
}

export function TierEditor({
  tiers,
  onChange,
  error,
}: {
  tiers: PriceTier[];
  onChange: (tiers: PriceTier[]) => void;
  error?: string;
}) {
  const update = (index: number, patch: Partial<PriceTier>) =>
    onChange(
      normalize(tiers.map((tier, at) => (at === index ? { ...tier, ...patch } : tier))),
    );

  const add = () => {
    const last = tiers[tiers.length - 1];
    if (!last) {
      onChange([{ minPax: 1, maxPax: null, pricePerPersonIdr: 100_000 }]);
      return;
    }
    // The band that was open ended now stops at its own first person, and the
    // new one takes over from the next; the operator moves the boundary.
    const closed = tiers.map((tier, at) =>
      at === tiers.length - 1 ? { ...tier, maxPax: tier.minPax } : tier,
    );
    onChange(
      normalize([
        ...closed,
        { minPax: last.minPax + 1, maxPax: null, pricePerPersonIdr: last.pricePerPersonIdr },
      ]),
    );
  };

  const remove = (index: number) => onChange(normalize(tiers.filter((_, at) => at !== index)));

  return (
    <Stack gap="sm">
      <Stack gap="sm" as="ul">
        {tiers.map((tier, index) => {
          const last = index === tiers.length - 1;
          return (
            <Surface as="li" tone="sunk" padding="sm" key={index}>
              <Stack gap="sm">
                <Cluster justify="between" gap="sm">
                  <span className="font-display text-[1.05rem]">{rangeLabel(tier, last)}</span>
                  <ActionButton
                    variant="quiet"
                    size="sm"
                    aria-label={`Hapus rentang ${index + 1}`}
                    disabled={tiers.length === 1}
                    onClick={() => remove(index)}
                  >
                    <Glyph name="X" size={16} />
                  </ActionButton>
                </Cluster>

                <Grid cols={2} gap="sm">
                  {last ? (
                    <p className="self-center text-[13.5px] leading-snug text-ink-soft">
                      Tanpa batas atas: berlaku untuk semua jumlah orang di atas rentang
                      sebelumnya.
                    </p>
                  ) : (
                    <NumberField
                      label="Sampai berapa orang"
                      value={tier.maxPax ?? Number.NaN}
                      min={tier.minPax}
                      step={1}
                      onChange={(value) => update(index, { maxPax: value })}
                    />
                  )}
                  <NumberField
                    label="Harga per orang (Rp)"
                    value={tier.pricePerPersonIdr}
                    min={0}
                    step={1000}
                    hint={
                      Number.isInteger(tier.pricePerPersonIdr) && tier.pricePerPersonIdr > 0
                        ? formatMoney(tier.pricePerPersonIdr, "IDR")
                        : undefined
                    }
                    onChange={(value) => update(index, { pricePerPersonIdr: value })}
                  />
                </Grid>
              </Stack>
            </Surface>
          );
        })}
      </Stack>

      <Cluster>
        <ActionButton variant="outline" size="sm" onClick={add}>
          <Glyph name="Plus" size={16} />
          Tambah rentang
        </ActionButton>
      </Cluster>

      {error ? <FieldError id="tiers-error">{error}</FieldError> : null}
    </Stack>
  );
}
