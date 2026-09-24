"use client";

import { useEffect, useId, useRef } from "react";
import { ActionButton } from "@/components/atoms/ActionButton";
import { Cluster } from "@/components/atoms/Cluster";
import { Stack } from "@/components/atoms/Stack";

/**
 * A confirmation that cannot be pressed by accident. It is the browser's own
 * modal dialog, so focus is trapped inside it, Escape closes it, and everything
 * behind it is inert without any of that being reimplemented.
 *
 * Deleting is permanent, so the copy says so and points at the safer choice
 * (hiding) before the button that cannot be undone.
 */
export function ConfirmDelete({
  open,
  title,
  children,
  confirmLabel = "Hapus permanen",
  pending = false,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  children: React.ReactNode;
  confirmLabel?: string;
  pending?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onCancel}
      className="m-auto w-[min(92vw,28rem)] rounded-[var(--radius-soft)] bg-white p-0 text-ink shadow-lift backdrop:bg-abyss/70"
    >
      <div className="p-6">
        <Stack gap="md">
          <h2 id={titleId} className="font-display text-[1.35rem] leading-tight">
            {title}
          </h2>
          <div className="text-[14.5px] leading-relaxed text-ink-soft">{children}</div>
          <Cluster gap="sm" justify="end">
            <ActionButton variant="quiet" onClick={onCancel} disabled={pending}>
              Batal
            </ActionButton>
            <ActionButton variant="primary" onClick={onConfirm} disabled={pending}>
              {pending ? "Menghapus..." : confirmLabel}
            </ActionButton>
          </Cluster>
        </Stack>
      </div>
    </dialog>
  );
}
