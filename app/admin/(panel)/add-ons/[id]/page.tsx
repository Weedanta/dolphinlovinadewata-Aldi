import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPage } from "@/components/admin/AdminPage";
import { AddOnForm } from "@/components/admin/AddOnForm";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Glyph } from "@/components/atoms/Glyph";
import { getAdminCatalog } from "@/lib/catalog/admin";
import { blankAddOn, nextSortOrder } from "@/lib/catalog/blank";
import { withPhotoPath } from "@/lib/catalog/mappers";
import { requireAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Add-on" };

export default async function AddOnEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const catalog = await getAdminCatalog(supabase);

  const isNew = id === "new";
  const existing = catalog.addOns.find((addOn) => addOn.id === id);
  if (!isNew && !existing) notFound();

  const initial = existing ? withPhotoPath(existing) : blankAddOn(nextSortOrder(catalog.addOns));

  return (
    <AdminPage
      narrow
      title={isNew ? "Add-on Baru" : "Ubah Add-on"}
      lede={existing ? existing.name.id : "Tambahan yang bisa dicentang tamu saat memesan."}
      back={
        <ActionLink
          href="/admin/add-ons"
          variant="quiet"
          size="sm"
          mark={<Glyph name="ChevronLeft" size={16} />}
          className="self-start"
        >
          Kembali ke daftar
        </ActionLink>
      }
    >
      <AddOnForm key={initial.id} initial={initial} isNew={isNew} />
    </AdminPage>
  );
}
