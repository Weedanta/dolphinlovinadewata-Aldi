"use client";

import { useEffect, useRef, useState } from "react";
import { ActionButton } from "@/components/atoms/ActionButton";
import { actionClass } from "@/components/atoms/actionStyles";
import { Cluster } from "@/components/atoms/Cluster";
import { Stack } from "@/components/atoms/Stack";
import { FieldError } from "@/components/molecules/FieldError";
import { PHOTO_BUCKET, photoUrlFor } from "@/lib/catalog/mappers";
import { compressImage, MAX_BYTES } from "@/lib/image/compress";
import { createBrowserSupabase } from "@/lib/supabase/browser";

const megabytes = (bytes: number) =>
  `${(bytes / (1024 * 1024)).toLocaleString("id-ID", { maximumFractionDigits: 1 })} MB`;

/**
 * The photo of a package, an add-on or a pickup area. Whatever the operator picks, it is shrunk in their
 * own browser to at most 2 MB before it goes anywhere, so a 9 MB phone photo is
 * fine to choose and the site never has to serve one. The bucket refuses
 * anything over 2 MB as well, so the limit holds even if this step is skipped.
 *
 * The file goes straight from the browser to Storage under the admin's session
 * rather than through a Server Action, which has a much smaller body limit.
 * The package row is saved separately, so an upload that is replaced or removed
 * before saving is deleted here, to keep abandoned pictures from piling up.
 */
export function PhotoUploader({
  value,
  committedPath,
  stem,
  label = "Foto paket",
  emptyText = "Belum ada foto. Kartu paket tampil tanpa foto.",
  onChange,
  error,
}: {
  /** The photo currently chosen, saved or not. */
  value: string | null;
  /** The photo that is stored on the package right now. */
  committedPath: string | null;
  /** The start of the file name, so the bucket stays readable: usually the row id with a prefix. */
  stem: string;
  label?: string;
  /** What the empty frame says the site does without a photo. */
  emptyText?: string;
  onChange: (path: string | null) => void;
  error?: string;
}) {
  const [status, setStatus] = useState<"idle" | "compressing" | "uploading">("idle");
  const [info, setInfo] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const previewRef = useRef<string | null>(null);

  // Object URLs hold the image in memory until they are revoked.
  useEffect(() => {
    return () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    };
  }, []);

  const showPreview = (blob: Blob | null) => {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    const url = blob ? URL.createObjectURL(blob) : null;
    previewRef.current = url;
    setPreview(url);
  };

  /** An upload nobody saved is clutter; the saved photo is never touched here. */
  const discardUnsaved = async (path: string | null) => {
    if (!path || path === committedPath) return;
    try {
      await createBrowserSupabase().storage.from(PHOTO_BUCKET).remove([path]);
    } catch {
      // Best effort: a leftover file is harmless.
    }
  };

  const choose = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setProblem(null);
    setInfo(null);
    try {
      setStatus("compressing");
      const blob = await compressImage(file);

      setStatus("uploading");
      const extension = blob.type === "image/jpeg" ? "jpg" : "webp";
      const safeStem = stem.replace(/[^a-z0-9-]/g, "").replace(/-+$/, "") || "draft";
      const objectPath = `${safeStem}-${Date.now().toString(36)}.${extension}`;

      const { error: uploadError } = await createBrowserSupabase()
        .storage.from(PHOTO_BUCKET)
        .upload(objectPath, blob, {
          contentType: blob.type,
          cacheControl: "31536000",
          upsert: false,
        });
      if (uploadError) throw new Error(`Gagal mengunggah: ${uploadError.message}`);

      await discardUnsaved(value);
      showPreview(blob);
      setInfo(`Foto siap: ${megabytes(blob.size)} (aslinya ${megabytes(file.size)}). Batas ${megabytes(MAX_BYTES)}.`);
      onChange(objectPath);
    } catch (caught) {
      setProblem(caught instanceof Error ? caught.message : "Gagal memproses foto.");
    } finally {
      setStatus("idle");
    }
  };

  const remove = async () => {
    setProblem(null);
    setInfo(null);
    await discardUnsaved(value);
    showPreview(null);
    onChange(null);
  };

  const shownSrc = preview ?? photoUrlFor(value, process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");
  const busy = status !== "idle";

  return (
    <Stack gap="sm">
      <span className="text-[14.5px] font-semibold">{label}</span>

      <span className="relative block aspect-16/10 w-full max-w-sm overflow-hidden rounded-[var(--radius-soft)] bg-foam-warm">
        {shownSrc ? (
          // A blob preview and a stored photo are both plain images here; this
          // is an admin screen, so next/image's optimisation buys nothing.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shownSrc} alt={`${label} saat ini`} className="absolute inset-0 size-full object-cover" />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-[13.5px] text-ink-soft">
            {emptyText}
          </span>
        )}
      </span>

      <Cluster gap="sm">
        <label
          className={actionClass(
            "outline",
            "sm",
            "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-tide",
          )}
          aria-disabled={busy}
        >
          <input
            type="file"
            accept="image/*"
            disabled={busy}
            onChange={choose}
            className="sr-only"
          />
          <span>{value ? "Ganti foto" : "Pilih foto"}</span>
        </label>
        {value ? (
          <ActionButton variant="quiet" size="sm" disabled={busy} onClick={remove}>
            Hapus foto
          </ActionButton>
        ) : null}
      </Cluster>

      <p role="status" className="text-[13.5px] text-ink-soft">
        {status === "compressing"
          ? "Mengecilkan foto..."
          : status === "uploading"
            ? "Mengunggah..."
            : (info ??
              `Pilih foto apa pun. Foto akan dikecilkan otomatis sampai maksimal ${megabytes(MAX_BYTES)}.`)}
      </p>

      {problem ? <FieldError id="photo-problem">{problem}</FieldError> : null}
      {error ? <FieldError id="photo-error">{error}</FieldError> : null}
    </Stack>
  );
}
