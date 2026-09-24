"use client";

import { useState } from "react";
import { savePackage } from "@/app/admin/(panel)/actions";
import { ActionButton } from "@/components/atoms/ActionButton";
import { ActionLink } from "@/components/atoms/ActionLink";
import { SegmentedToggle } from "@/components/atoms/SegmentedToggle";
import { Grid } from "@/components/atoms/Grid";
import { Stack } from "@/components/atoms/Stack";
import { Cluster } from "@/components/atoms/Cluster";
import { FieldError } from "@/components/molecules/FieldError";
import { ACTIVITIES, type Activity, type BoatType } from "@/content/types";
import { slugify, validatePackage, type PackageInput } from "@/lib/catalog/validate";
import { CheckChip, NumberField, TextAreaField, TextField, Toggle } from "./Field";
import { FormSection } from "./FormSection";
import { PhotoUploader } from "./PhotoUploader";
import { SubmitBar } from "./SubmitBar";
import { TextPairList } from "./TextPairList";
import { TierEditor } from "./TierEditor";
import { useSaveForm } from "./useSaveForm";

export const ACTIVITY_LABELS: Record<Activity, string> = {
  sunrise: "Matahari terbit",
  dolphins: "Lumba-lumba",
  swim: "Berenang",
  snorkeling: "Snorkeling",
};

/**
 * Everything about one package on one page: what it is called in both
 * languages, what it costs at each party size, what it includes, and its photo.
 * Saving writes it to the database and the public site picks it up at once.
 */
export function PackageForm({ initial, isNew }: { initial: PackageInput; isNew: boolean }) {
  // The photo stored on the package right now. It moves only after a save, so
  // the uploader knows which pictures are still unsaved and safe to discard.
  const [savedPhoto, setSavedPhoto] = useState<string | null>(initial.photoPath);
  // Until the operator types an id themselves, it follows the English name.
  const [idTouched, setIdTouched] = useState(!isNew);

  const { draft, change, errors, message, pending, submit } = useSaveForm<PackageInput>({
    initial,
    isNew,
    validate: validatePackage,
    save: (value) => savePackage(value, isNew, savedPhoto),
    editHref: (value) => `/admin/packages/${value.id}`,
    onSaved: (value) => setSavedPhoto(value.photoPath),
  });

  const toggleActivity = (activity: Activity, on: boolean) =>
    change({
      activities: on
        ? [...draft.activities, activity]
        : draft.activities.filter((item) => item !== activity),
    });

  const failed = Object.keys(errors).length > 0;

  return (
    <form onSubmit={submit} noValidate>
      <Stack gap="lg">
        <FormSection title="Dasar">
          <Grid cols={2} gap="md">
            <TextField
              label="ID paket"
              hint={
                isNew
                  ? "Huruf kecil dan tanda hubung. Dipakai di tautan pemesanan, jadi tidak bisa diubah setelah disimpan."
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
            <Stack gap="xs">
              <span className="text-[14.5px] font-semibold">Jenis kapal</span>
              <SegmentedToggle<BoatType>
                label="Jenis kapal"
                value={draft.boat}
                onChange={(boat) => change({ boat })}
                options={[
                  { value: "sharing", label: "Open trip", icon: "Users" },
                  { value: "private", label: "Kapal pribadi", icon: "Anchor" },
                ]}
              />
              {errors.boat ? <FieldError id="boat-error">{errors.boat}</FieldError> : null}
            </Stack>
            <NumberField
              label="Durasi (menit)"
              hint="Dipakai untuk jam kembali di kartu paket."
              value={draft.durationMinutes}
              min={15}
              max={600}
              step={15}
              error={errors.durationMinutes}
              onChange={(durationMinutes) => change({ durationMinutes })}
            />
            <NumberField
              label="Durasi terlama (menit)"
              hint="Sama dengan durasi di atas bila tidak berupa rentang. 120 dan 180 tampil sebagai ±2–3 jam."
              value={draft.durationMaxMinutes}
              min={15}
              max={600}
              step={15}
              error={errors.durationMaxMinutes}
              onChange={(durationMaxMinutes) => change({ durationMaxMinutes })}
            />
            <NumberField
              label="Urutan"
              hint="Angka kecil tampil lebih dulu. Tombol panah di daftar mengaturnya juga."
              value={draft.sortOrder}
              step={10}
              error={errors.sortOrder}
              onChange={(sortOrder) => change({ sortOrder })}
            />
          </Grid>
          <Toggle
            label={draft.isActive ? "Aktif: tampil dan bisa dipesan" : "Tersembunyi: tidak tampil di situs"}
            hint="Paket tersembunyi tidak hilang. Nyalakan lagi kapan pun."
            checked={draft.isActive}
            onChange={(isActive) => change({ isActive })}
          />
          {errors.isActive ? <FieldError id="active-error">{errors.isActive}</FieldError> : null}
        </FormSection>

        <FormSection title="Nama dan deskripsi" hint="Tulis di kedua bahasa. Tamu melihat sesuai bahasa yang mereka pilih.">
          <Grid cols={2} gap="md">
            <TextField
              label="Nama (Indonesia)"
              value={draft.name.id}
              error={errors["name.id"]}
              onChange={(id) => change({ name: { ...draft.name, id } })}
            />
            <TextField
              label="Nama (English)"
              value={draft.name.en}
              error={errors["name.en"]}
              onChange={(en) => {
                change({
                  name: { ...draft.name, en },
                  ...(isNew && !idTouched ? { id: slugify(en) } : {}),
                });
              }}
            />
            <TextAreaField
              label="Deskripsi (Indonesia)"
              value={draft.blurb.id}
              error={errors["blurb.id"]}
              onChange={(id) => change({ blurb: { ...draft.blurb, id } })}
            />
            <TextAreaField
              label="Deskripsi (English)"
              value={draft.blurb.en}
              error={errors["blurb.en"]}
              onChange={(en) => change({ blurb: { ...draft.blurb, en } })}
            />
          </Grid>
        </FormSection>

        <FormSection
          title="Poin di kartu"
          hint='Dua atau tiga poin singkat bertanda centang di kartu paket, misalnya "Kapal pribadi" atau "Kapten lokal". Durasi ditambahkan otomatis. Kalau kosong, kartu memakai dua baris pertama dari daftar termasuk.'
        >
          <TextPairList
            title="Poin"
            items={draft.highlights}
            path="highlights"
            errors={errors}
            addLabel="Tambah poin"
            emptyText="Belum ada poin."
            onChange={(highlights) => change({ highlights })}
          />
          {errors.highlights ? <FieldError id="highlights-error">{errors.highlights}</FieldError> : null}
        </FormSection>

        <FormSection
          title="Harga per orang"
          hint="Harga bergantung pada jumlah orang dalam satu pemesanan. Isi sampai berapa orang tiap rentang berlaku; rentang terakhir berlaku untuk semua orang di atasnya."
        >
          <TierEditor
            tiers={draft.tiers}
            error={errors.tiers}
            onChange={(tiers) => change({ tiers })}
          />
        </FormSection>

        <FormSection title="Foto" hint="Tampil di bagian atas kartu paket. Foto besar dikecilkan otomatis.">
          <PhotoUploader
            value={draft.photoPath}
            committedPath={savedPhoto}
            stem={draft.id}
            error={errors.photoPath}
            onChange={(photoPath) => change({ photoPath })}
          />
        </FormSection>

        <FormSection
          title="Aktivitas"
          hint="Menentukan add-on yang ditawarkan. Contoh: paket yang sudah ada snorkeling tidak ditawari add-on snorkeling lagi."
        >
          <Cluster gap="sm">
            {ACTIVITIES.map((activity) => (
              <CheckChip
                key={activity}
                label={ACTIVITY_LABELS[activity]}
                checked={draft.activities.includes(activity)}
                onChange={(on) => toggleActivity(activity, on)}
              />
            ))}
          </Cluster>
          {errors.activities ? <FieldError id="activities-error">{errors.activities}</FieldError> : null}
        </FormSection>

        <FormSection title="Yang termasuk dan tidak termasuk">
          <TextPairList
            title="Termasuk"
            items={draft.includes}
            path="includes"
            errors={errors}
            addLabel="Tambah baris termasuk"
            emptyText="Belum ada baris."
            onChange={(includes) => change({ includes })}
          />
          <TextPairList
            title="Tidak termasuk"
            items={draft.excludes}
            path="excludes"
            errors={errors}
            addLabel="Tambah baris tidak termasuk"
            emptyText="Belum ada baris."
            onChange={(excludes) => change({ excludes })}
          />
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
          <ActionLink href="/admin/packages" variant="quiet">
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
