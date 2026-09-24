"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  deleteAddOn,
  deletePackage,
  deletePickup,
  moveItem,
  setActive,
  type CatalogTable as TableKind,
  type SaveResult,
} from "@/app/admin/(panel)/actions";
import { ActionButton } from "@/components/atoms/ActionButton";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Cluster } from "@/components/atoms/Cluster";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";
import { FieldError } from "@/components/molecules/FieldError";
import { cn } from "@/lib/cn";
import { ConfirmDelete } from "./ConfirmDelete";
import { Toggle } from "./Field";

export type TableRow = {
  id: string;
  title: string;
  subtitle: string;
  isActive: boolean;
  photoUrl: string | null;
  /** Shown in place of the photo when there is none. */
  icon: GlyphName;
};

const removers: Record<TableKind, (id: string) => Promise<SaveResult>> = {
  packages: deletePackage,
  add_ons: deleteAddOn,
  pickup_areas: deletePickup,
};

/**
 * One list of the catalog: what it is, whether it is on sale, where it sits in
 * the order, and the way into its form. Hiding is a switch on the row because
 * it is the everyday action; deleting is behind a confirmation because it is
 * not.
 */
export function CatalogTable({
  kind,
  editBase,
  rows,
  emptyText,
}: {
  kind: TableKind;
  /** Where the edit page for a row lives, without the id. */
  editBase: string;
  rows: TableRow[];
  emptyText: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirming, setConfirming] = useState<TableRow | null>(null);

  const run = (id: string, action: () => Promise<SaveResult>, after?: () => void) => {
    setMessage(null);
    setBusyId(id);
    start(async () => {
      const result = await action();
      setBusyId(null);
      if (!result.ok) {
        setMessage(result.message ?? "Perubahan gagal disimpan.");
        return;
      }
      after?.();
      router.refresh();
    });
  };

  if (rows.length === 0) {
    return <p className="text-[14.5px] text-ink-soft">{emptyText}</p>;
  }

  return (
    <Stack gap="sm">
      <Stack gap="sm" as="ul">
        {rows.map((row, index) => {
          const busy = pending && busyId === row.id;
          return (
            <Surface as="li" tone="paper" padding="sm" key={row.id} className="shadow-float">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <Link
                  href={`${editBase}/${row.id}`}
                  className={cn(
                    "group flex min-w-0 flex-1 items-center gap-4",
                    !row.isActive && "opacity-60",
                  )}
                >
                  {row.photoUrl ? (
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-abyss sm:size-16">
                      <Image src={row.photoUrl} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                  ) : (
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-shallow-soft text-tide sm:size-16">
                      <Glyph name={row.icon} size={24} />
                    </span>
                  )}
                  <Stack gap="xs" className="min-w-0">
                    <span className="font-display text-[1.1rem] leading-snug transition-colors group-hover:text-tide">
                      {row.title}
                    </span>
                    <span className="text-[13.5px] text-ink-soft">
                      {row.isActive ? row.subtitle : `Tersembunyi. ${row.subtitle}`}
                    </span>
                  </Stack>
                </Link>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-line pt-3 md:justify-end md:border-0 md:pt-0">
                  <Toggle
                    label={row.isActive ? "Aktif" : "Tersembunyi"}
                    checked={row.isActive}
                    disabled={busy}
                    onChange={(next) => run(row.id, () => setActive(kind, row.id, next))}
                  />
                  <Cluster gap="xs" wrap={false}>
                    <ActionButton
                      variant="quiet"
                      size="sm"
                      aria-label={`Naikkan ${row.title}`}
                      disabled={busy || index === 0}
                      onClick={() => run(row.id, () => moveItem(kind, row.id, "up"))}
                    >
                      <Glyph name="ChevronDown" size={16} className="rotate-180" />
                    </ActionButton>
                    <ActionButton
                      variant="quiet"
                      size="sm"
                      aria-label={`Turunkan ${row.title}`}
                      disabled={busy || index === rows.length - 1}
                      onClick={() => run(row.id, () => moveItem(kind, row.id, "down"))}
                    >
                      <Glyph name="ChevronDown" size={16} />
                    </ActionButton>
                    <ActionLink
                      href={`${editBase}/${row.id}`}
                      variant="primary"
                      size="sm"
                      mark={<Glyph name="Pencil" size={15} />}
                    >
                      Ubah
                    </ActionLink>
                    <ActionButton
                      variant="quiet"
                      size="sm"
                      disabled={busy}
                      aria-label={`Hapus ${row.title}`}
                      onClick={() => setConfirming(row)}
                      className="text-ink-soft hover:text-ink"
                    >
                      <Glyph name="Trash2" size={17} />
                    </ActionButton>
                  </Cluster>
                </div>
              </div>
            </Surface>
          );
        })}
      </Stack>

      {message ? <FieldError id={`${kind}-error`}>{message}</FieldError> : null}

      <ConfirmDelete
        open={confirming !== null}
        title={confirming ? `Hapus "${confirming.title}"?` : ""}
        pending={pending}
        onCancel={() => setConfirming(null)}
        onConfirm={() => {
          if (!confirming) return;
          run(confirming.id, () => removers[kind](confirming.id), () => setConfirming(null));
        }}
      >
        Penghapusan tidak bisa dibatalkan. Kalau hanya ingin berhenti menampilkannya di situs,
        matikan saklar Aktif saja: datanya tetap tersimpan dan bisa dinyalakan lagi kapan pun.
      </ConfirmDelete>
    </Stack>
  );
}
