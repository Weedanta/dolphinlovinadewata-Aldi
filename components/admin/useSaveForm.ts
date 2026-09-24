"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import type { SaveResult } from "@/app/admin/(panel)/actions";
import type { FieldErrors, Validation } from "@/lib/catalog/validate";

/**
 * The save cycle the three admin forms share: hold a draft, check it in the
 * browser for the operator's benefit, hand it to the Server Action (which
 * checks it again, because the browser is not trusted), and report what came
 * back. A page with unsaved changes asks before it is closed.
 *
 * Nothing is validated while the operator is still typing. A field they have
 * not reached is not a mistake, and marking it as one makes a form feel
 * hostile. The check runs on the press of Save, and a field's message clears
 * itself as soon as they change the draft again.
 */
export function useSaveForm<T extends object>({
  initial,
  isNew,
  validate,
  save,
  editHref,
  onSaved,
}: {
  initial: T;
  isNew: boolean;
  validate: (value: T) => Validation<T>;
  save: (value: T) => Promise<SaveResult>;
  /** Where a brand new row's own edit page is, once it exists. */
  editHref: (value: T) => string;
  onSaved?: (value: T) => void;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<T>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [pending, start] = useTransition();

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const change = (patch: Partial<T>) => {
    setDraft((current) => ({ ...current, ...patch }));
    setDirty(true);
    setMessage(null);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();

    const checked = validate(draft);
    if (!checked.ok) {
      setErrors(checked.errors);
      setMessage("Ada isian yang perlu diperbaiki. Lihat yang ditandai.");
      return;
    }

    setErrors({});
    setMessage(null);
    start(async () => {
      const result = await save(draft);
      if (!result.ok) {
        setErrors(result.errors);
        setMessage(result.message ?? "Ada isian yang perlu diperbaiki. Lihat yang ditandai.");
        return;
      }
      setDirty(false);
      onSaved?.(draft);
      setMessage("Tersimpan. Situs publik sudah diperbarui.");
      if (isNew) router.replace(editHref(draft));
      else router.refresh();
    });
  };

  return { draft, change, errors, message, pending, submit };
}
