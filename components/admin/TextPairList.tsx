"use client";

import { ActionButton } from "@/components/atoms/ActionButton";
import { Cluster } from "@/components/atoms/Cluster";
import { Glyph } from "@/components/atoms/Glyph";
import { Grid } from "@/components/atoms/Grid";
import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";
import type { LocalizedText } from "@/content/types";
import type { FieldErrors } from "@/lib/catalog/validate";
import { TextField } from "./Field";

/**
 * A list of lines the operator writes once in each language: what a package
 * includes, and what it does not. Each line is an Indonesian input beside an
 * English one, so neither language can be forgotten, and the order is theirs
 * to set because it is the order the guest reads them in.
 */
export function TextPairList({
  title,
  items,
  onChange,
  errors,
  path,
  addLabel,
  emptyText,
}: {
  title: string;
  items: LocalizedText[];
  onChange: (items: LocalizedText[]) => void;
  errors: FieldErrors;
  /** The key prefix the validator reports this list's errors under. */
  path: string;
  addLabel: string;
  emptyText: string;
}) {
  const set = (index: number, patch: Partial<LocalizedText>) =>
    onChange(items.map((item, at) => (at === index ? { ...item, ...patch } : item)));

  const move = (index: number, by: -1 | 1) => {
    const to = index + by;
    if (to < 0 || to >= items.length) return;
    const next = [...items];
    [next[index], next[to]] = [next[to], next[index]];
    onChange(next);
  };

  return (
    <Stack gap="sm">
      <h3 className="text-[14.5px] font-semibold">{title}</h3>

      {items.length === 0 ? <p className="text-[13.5px] text-ink-soft">{emptyText}</p> : null}

      <Stack gap="sm" as="ul">
        {items.map((item, index) => (
          <Surface as="li" tone="sunk" padding="sm" key={index}>
            <Stack gap="sm">
              <Grid cols={2} gap="sm">
                <TextField
                  label="Indonesia"
                  value={item.id}
                  error={errors[`${path}.${index}.id`]}
                  onChange={(value) => set(index, { id: value })}
                />
                <TextField
                  label="English"
                  value={item.en}
                  error={errors[`${path}.${index}.en`]}
                  onChange={(value) => set(index, { en: value })}
                />
              </Grid>
              <Cluster gap="xs">
                <ActionButton
                  variant="quiet"
                  size="sm"
                  aria-label={`Naikkan baris ${index + 1}`}
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                >
                  <Glyph name="ChevronDown" size={16} className="rotate-180" />
                </ActionButton>
                <ActionButton
                  variant="quiet"
                  size="sm"
                  aria-label={`Turunkan baris ${index + 1}`}
                  disabled={index === items.length - 1}
                  onClick={() => move(index, 1)}
                >
                  <Glyph name="ChevronDown" size={16} />
                </ActionButton>
                <ActionButton
                  variant="quiet"
                  size="sm"
                  aria-label={`Hapus baris ${index + 1}`}
                  onClick={() => onChange(items.filter((_, at) => at !== index))}
                >
                  <Glyph name="X" size={16} />
                </ActionButton>
              </Cluster>
            </Stack>
          </Surface>
        ))}
      </Stack>

      <Cluster>
        <ActionButton
          variant="outline"
          size="sm"
          onClick={() => onChange([...items, { id: "", en: "" }])}
        >
          <Glyph name="Plus" size={16} />
          {addLabel}
        </ActionButton>
      </Cluster>
    </Stack>
  );
}
