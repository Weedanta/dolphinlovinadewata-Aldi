import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/AdminPage";
import { CatalogTable } from "@/components/admin/CatalogTable";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Glyph } from "@/components/atoms/Glyph";
import { getAdminCatalog } from "@/lib/catalog/admin";
import { pickupRow } from "@/lib/catalog/adminRows";
import { requireAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Area jemput" };

/**
 * Read through the admin's own session and never cached, so a row that was
 * just hidden shows as hidden here even though the public site has dropped it.
 */
export default async function PickupsListPage() {
  const { supabase } = await requireAdmin();
  const catalog = await getAdminCatalog(supabase);

  return (
    <AdminPage
      title="Area jemput"
      lede="Tempat penjemputan, jamnya, biaya tambahan per rombongan, dan fotonya."
      action={
        <ActionLink href="/admin/pickups/new" variant="primary" mark={<Glyph name="Plus" size={16} />}>
          Tambah area
        </ActionLink>
      }
    >
      <CatalogTable
        kind="pickup_areas"
        editBase="/admin/pickups"
        rows={catalog.pickups.map(pickupRow)}
        emptyText="Belum ada area jemput."
      />
    </AdminPage>
  );
}
