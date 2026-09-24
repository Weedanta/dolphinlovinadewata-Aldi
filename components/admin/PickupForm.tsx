"use client";

import { useState } from "react";
import { savePickup } from "@/app/admin/(panel)/actions";
import { ActionButton } from "@/components/atoms/ActionButton";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Cluster } from "@/components/atoms/Cluster";
import { Grid } from "@/components/atoms/Grid";
import { Stack } from "@/components/atoms/Stack";
import { FieldError } from "@/components/molecules/FieldError";
import { MEETING_MINUTES, pickupMinutes } from "@/lib/catalog/select";
import { slugify, validatePickup, type PickupInput } from "@/lib/catalog/validate";
import { formatClock, formatMoney } from "@/lib/currency";
import { NumberField, TextField, Toggle } from "./Field";
import { FormSection } from "./FormSection";
import { PhotoUploader } from "./PhotoUploader";
import { SubmitBar } from "./SubmitBar";
import { useSaveForm } from "./useSaveForm";

/**
 * A place the driver collects guests from. The operator says how many minutes
 * before the 05.45 meeting time the driver arrives, and the form shows the
 * clock time that works out to, because that is the number a guest is told.
 */
export function PickupForm({ initial, isNew }: { initial: PickupInput; isNew: boolean }) {
  const [idTouched, setIdTouched] = useState(!isNew);
  // The photo stored on the row right now; see PackageForm.
  const [savedPhoto, setSavedPhoto] = useState<string | null>(initial.photoPath);

  const { draft, change, errors, message, pending, submit } = useSaveForm<PickupInput>({
    initial,
    isNew,
    validate: validatePickup,
    save: (value) => savePickup(value, isNew, savedPhoto),
    editHref: (value) => `/admin/pickups/${value.id}`,
    onSaved: (value) => setSavedPhoto(value.photoPath),
  });

  const failed = Object.keys(errors).length > 0;
  const validLead = Number.isInteger(draft.leadMinutes) && draft.leadMinutes >= 0;

  return (
    <form onSubmit={submit} noValidate>
      <Stack gap="lg">
        <FormSection title="Area">
          <Grid cols={2} gap="md">
            <TextField
              label="Nama area"
              hint="Nama tempat, sama di kedua bahasa."
              value={draft.name}
              error={errors.name}
              onChange={(name) =>
                change({
                  name,
                  ...(isNew && !idTouched ? { id: slugify(name) } : {}),
                })
              }
            />
            <TextField
              label="ID area"
              hint={
                isNew
                  ? "Huruf kecil dan tanda hubung. Tidak bisa diubah setelah disimpan."
                  : "ID tidak bisa diubah."
              }
              value={draft.id}
              readOnly={!isNew}
              error={errors.id}
              onChange={(value) => {
                setIdTouched(true);
                change({ id: value.toLowerCase().replace(/[^a-z0-9-]/g, "") });
              }}
            />
            <NumberField
              label="Berapa menit sebelum jam kumpul dijemput"
              hint={
                validLead
                  ? `Jam kumpul ${formatClock(MEETING_MINUTES)}, jadi tamu dijemput pukul ${formatClock(
                      pickupMinutes(draft),
                    )}.`
                  : undefined
              }
              value={draft.leadMinutes}
              min={0}
              max={600}
              step={5}
              error={errors.leadMinutes}
              onChange={(leadMinutes) => change({ leadMinutes })}
            />
            <NumberField
              label="Biaya tambahan per rombongan (Rp)"
              hint={
                draft.surchargeIdr === 0
                  ? "Gratis."
                  : Number.isInteger(draft.surchargeIdr) && draft.surchargeIdr > 0
                    ? `${formatMoney(draft.surchargeIdr, "IDR")} untuk seluruh rombongan, bukan per orang.`
                    : undefined
              }
              value={draft.surchargeIdr}
              min={0}
              step={10_000}
              error={errors.surchargeIdr}
              onChange={(surchargeIdr) => change({ surchargeIdr })}
            />
          </Grid>
          <Toggle
            label="Harga perkiraan"
            hint="Tamu diberi tahu bahwa biayanya dikonfirmasi lewat WhatsApp."
            checked={draft.estimated}
            onChange={(estimated) => change({ estimated })}
          />
          <Toggle
            label="Konfirmasi via WhatsApp"
            hint="Untuk area tanpa jam dan biaya tetap (misalnya Area Lainnya). Menit dan biaya di atas diabaikan."
            checked={draft.onRequest}
            onChange={(onRequest) => change({ onRequest })}
          />
        </FormSection>

        <FormSection
          title="Foto"
          hint="Tampil saat tamu memilih area ini, dan di kartu penjemputan pada halaman paket."
        >
          <PhotoUploader
            value={draft.photoPath}
            committedPath={savedPhoto}
            stem={draft.id ? `pickup-${draft.id}` : "pickup"}
            label="Foto area"
            emptyText="Belum ada foto. Area tampil tanpa foto."
            error={errors.photoPath}
            onChange={(photoPath) => change({ photoPath })}
          />
        </FormSection>

        <FormSection title="Tampil di situs">
          <Grid cols={2} gap="md">
            <Toggle
              label={draft.isActive ? "Aktif: bisa dipilih tamu" : "Tersembunyi: tidak ditawarkan"}
              checked={draft.isActive}
              onChange={(isActive) => change({ isActive })}
            />
            <NumberField
              label="Urutan"
              value={draft.sortOrder}
              step={10}
              error={errors.sortOrder}
              onChange={(sortOrder) => change({ sortOrder })}
            />
          </Grid>
        </FormSection>
      </Stack>

      <SubmitBar>
        {message ? (
          failed ? (
            <FieldError id="form-error">{message}</FieldError>
          ) : (
            <p role="status" className="text-[14px] font-semibold">
              {message}
            </p>
          )
        ) : (
          <span />
        )}
        <Cluster gap="sm">
          <ActionLink href="/admin/pickups" variant="quiet">
            Kembali
          </ActionLink>
          <ActionButton type="submit" variant="primary" disabled={pending}>
            {pending ? "Menyimpan..." : "Simpan"}
          </ActionButton>
        </Cluster>
      </SubmitBar>
    </form>
  );
}
