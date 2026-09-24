import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/AdminPage";
import { CatalogTable } from "@/components/admin/CatalogTable";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Glyph } from "@/components/atoms/Glyph";
import { getAdminCatalog } from "@/lib/catalog/admin";
import { addOnRow } from "@/lib/catalog/adminRows";
import { requireAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Add-on" };

/**
 * Read through the admin's own session and never cached, so a row that was
 * just hidden shows as hidden here even though the public site has dropped it.
 */
export default async function AddOnsListPage() {
  const { supabase } = await requireAdmin();
  const catalog = await getAdminCatalog(supabase);

  return (
    <AdminPage
      title="Add-on"
      lede="Tambahan yang bisa dicentang tamu saat memesan, lengkap dengan foto atau ikonnya."
      action={
        <ActionLink href="/admin/add-ons/new" variant="primary" mark={<Glyph name="Plus" size={16} />}>
          Tambah add-on
        </ActionLink>
      }
    >
      <CatalogTable
        kind="add_ons"
        editBase="/admin/add-ons"
        rows={catalog.addOns.map(addOnRow)}
        emptyText="Belum ada add-on."
      />
    </AdminPage>
  );
}
