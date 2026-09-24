"use client";

import { useState } from "react";
import { saveAddOn } from "@/app/admin/(panel)/actions";
import { ActionButton } from "@/components/atoms/ActionButton";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Cluster } from "@/components/atoms/Cluster";
import { Grid } from "@/components/atoms/Grid";
import { SegmentedToggle } from "@/components/atoms/SegmentedToggle";
import { Stack } from "@/components/atoms/Stack";
import { FieldError } from "@/components/molecules/FieldError";
import {
  ACTIVITIES,
  ADD_ON_ICONS,
  type Activity,
  type AddOnIcon,
  type BoatType,
} from "@/content/types";
import { slugify, validateAddOn, type AddOnInput } from "@/lib/catalog/validate";
import { ACTIVITY_LABELS } from "./PackageForm";
import { CheckChip, NumberField, SelectField, TextAreaField, TextField, Toggle } from "./Field";
import { FormSection } from "./FormSection";
import { PhotoUploader } from "./PhotoUploader";
import { SubmitBar } from "./SubmitBar";
import { TierEditor } from "./TierEditor";
import { useSaveForm } from "./useSaveForm";

type Kind = AddOnInput["pricing"]["kind"];

const ICON_LABELS: Record<AddOnIcon, string> = {
  Star: "Bintang",
  Camera: "Kamera",
  UtensilsCrossed: "Makan",
  Coffee: "Kopi",
  Croissant: "Roti",
  Fish: "Ikan / snorkeling",
  Waves: "Ombak",
  Glasses: "Kacamata",
  LifeBuoy: "Pelampung",
  Sailboat: "Kapal",
  Sunrise: "Matahari terbit",
  TreePalm: "Pohon kelapa",
  Car: "Mobil",
};

const BOAT_LABELS: Record<BoatType, string> = {
  sharing: "Open trip",
  private: "Kapal pribadi",
};

/**
 * An extra a guest can tick on the booking page. It prices in one of three
 * ways, and switching between them keeps the figure the operator already typed
 * instead of starting from zero.
 */
export function AddOnForm({ initial, isNew }: { initial: AddOnInput; isNew: boolean }) {
  const [idTouched, setIdTouched] = useState(!isNew);
  // The photo stored on the row right now; see PackageForm.
  const [savedPhoto, setSavedPhoto] = useState<string | null>(initial.photoPath);

  const { draft, change, errors, message, pending, submit } = useSaveForm<AddOnInput>({
    initial,
    isNew,
    validate: validateAddOn,
    save: (value) => saveAddOn(value, isNew, savedPhoto),
    editHref: (value) => `/admin/add-ons/${value.id}`,
    onSaved: (value) => setSavedPhoto(value.photoPath),
  });

  const setKind = (kind: Kind) => {
    const current = draft.pricing;
    const price =
      current.kind === "tiered"
        ? (current.tiers[0]?.pricePerPersonIdr ?? 25_000)
        : current.priceIdr;
    change({
      pricing:
        kind === "tiered"
          ? { kind, tiers: [{ minPax: 1, maxPax: null, pricePerPersonIdr: price }] }
          : { kind, priceIdr: price },
    });
  };

  const toggleBoat = (boat: BoatType, on: boolean) =>
    change({
      boats: on ? [...draft.boats, boat] : draft.boats.filter((item) => item !== boat),
    });

  const failed = Object.keys(errors).length > 0;

  return (
    <form onSubmit={submit} noValidate>
      <Stack gap="lg">
        <FormSection title="Dasar">
          <Grid cols={2} gap="md">
            <TextField
              label="ID add-on"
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
              label="Urutan"
              value={draft.sortOrder}
              step={10}
              error={errors.sortOrder}
              onChange={(sortOrder) => change({ sortOrder })}
            />
          </Grid>
          <Toggle
            label={draft.isActive ? "Aktif: bisa dipilih tamu" : "Tersembunyi: tidak ditawarkan"}
            checked={draft.isActive}
            onChange={(isActive) => change({ isActive })}
          />
        </FormSection>

        <FormSection title="Nama dan deskripsi" hint="Tulis di kedua bahasa.">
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
              onChange={(en) =>
                change({
                  name: { ...draft.name, en },
                  ...(isNew && !idTouched ? { id: slugify(en) } : {}),
                })
              }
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
          title="Foto dan ikon"
          hint="Foto tampil di kartu tambahan. Tanpa foto, kartu memakai ikon yang dipilih di sini."
        >
          <PhotoUploader
            value={draft.photoPath}
            committedPath={savedPhoto}
            stem={draft.id ? `addon-${draft.id}` : "addon"}
            label="Foto add-on"
            emptyText="Belum ada foto. Kartu memakai ikon."
            error={errors.photoPath}
            onChange={(photoPath) => change({ photoPath })}
          />
          <SelectField<AddOnIcon>
            label="Ikon"
            value={draft.icon}
            error={errors.icon}
            onChange={(icon) => change({ icon })}
            options={ADD_ON_ICONS.map((icon) => ({ value: icon, label: ICON_LABELS[icon] }))}
          />
        </FormSection>

        <FormSection title="Harga">
          <Stack gap="xs">
            <span className="text-[14.5px] font-semibold">Cara menghitung</span>
            <SegmentedToggle<Kind>
              label="Cara menghitung harga"
              value={draft.pricing.kind}
              onChange={setKind}
              options={[
                { value: "perPerson", label: "Per orang", icon: "Users" },
                { value: "flat", label: "Per rombongan", icon: "Sailboat" },
                { value: "tiered", label: "Bertingkat", icon: "Star" },
              ]}
            />
          </Stack>

          {draft.pricing.kind === "tiered" ? (
            <TierEditor
              tiers={draft.pricing.tiers}
              error={errors["pricing.tiers"]}
              onChange={(tiers) => change({ pricing: { kind: "tiered", tiers } })}
            />
          ) : (
            <NumberField
              label={
                draft.pricing.kind === "flat"
                  ? "Harga sekali untuk seluruh rombongan (Rp)"
                  : "Harga per orang (Rp)"
              }
              value={draft.pricing.priceIdr}
              min={0}
              step={1000}
              error={errors["pricing.priceIdr"]}
              onChange={(priceIdr) =>
                change({
                  pricing: {
                    kind: draft.pricing.kind === "flat" ? "flat" : "perPerson",
                    priceIdr,
                  },
                })
              }
            />
          )}

          <Toggle
            label="Harga perkiraan"
            hint="Tamu diberi tahu bahwa harganya dikonfirmasi lewat WhatsApp."
            checked={draft.estimated}
            onChange={(estimated) => change({ estimated })}
          />
        </FormSection>

        <FormSection title="Ditawarkan untuk">
          <Stack gap="xs">
            <span className="text-[14.5px] font-semibold">Jenis kapal</span>
            <Cluster gap="sm">
              {(Object.keys(BOAT_LABELS) as BoatType[]).map((boat) => (
                <CheckChip
                  key={boat}
                  label={BOAT_LABELS[boat]}
                  checked={draft.boats.includes(boat)}
                  onChange={(on) => toggleBoat(boat, on)}
                />
              ))}
            </Cluster>
            {errors.boats ? <FieldError id="boats-error">{errors.boats}</FieldError> : null}
          </Stack>

          <SelectField<Activity | "">
            label="Sudah termasuk di paket yang punya aktivitas"
            hint="Kalau paket sudah melakukan aktivitas ini, add-on ini tidak ditawarkan supaya tamu tidak membayar dua kali."
            value={draft.coversActivity ?? ""}
            error={errors.coversActivity}
            onChange={(value) => change({ coversActivity: value === "" ? undefined : value })}
            options={[
              { value: "", label: "Tidak ada" },
              ...ACTIVITIES.map((activity) => ({
                value: activity,
                label: ACTIVITY_LABELS[activity],
              })),
            ]}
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
          <ActionLink href="/admin/add-ons" variant="quiet">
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
