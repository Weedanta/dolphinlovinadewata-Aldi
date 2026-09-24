import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPage } from "@/components/admin/AdminPage";
import { PickupForm } from "@/components/admin/PickupForm";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Glyph } from "@/components/atoms/Glyph";
import { getAdminCatalog } from "@/lib/catalog/admin";
import { blankPickup, nextSortOrder } from "@/lib/catalog/blank";
import { withPhotoPath } from "@/lib/catalog/mappers";
import { requireAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Area jemput" };

export default async function PickupEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const catalog = await getAdminCatalog(supabase);

  const isNew = id === "new";
  const existing = catalog.pickups.find((area) => area.id === id);
  if (!isNew && !existing) notFound();

  const initial = existing ? withPhotoPath(existing) : blankPickup(nextSortOrder(catalog.pickups));

  return (
    <AdminPage
      narrow
      title={isNew ? "Area Jemput Baru" : "Ubah Area Jemput"}
      lede={existing ? existing.name : "Tempat tamu dijemput, jamnya, dan biaya tambahannya."}
      back={
        <ActionLink
          href="/admin/pickups"
          variant="quiet"
          size="sm"
          mark={<Glyph name="ChevronLeft" size={16} />}
          className="self-start"
        >
          Kembali ke daftar
        </ActionLink>
      }
    >
      <PickupForm key={initial.id} initial={initial} isNew={isNew} />
    </AdminPage>
  );
}
