import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/AdminPage";
import { CatalogTable } from "@/components/admin/CatalogTable";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Glyph } from "@/components/atoms/Glyph";
import { getAdminCatalog } from "@/lib/catalog/admin";
import { packageRow } from "@/lib/catalog/adminRows";
import { requireAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Paket" };

/**
 * Read through the admin's own session and never cached, so a row that was
 * just hidden shows as hidden here even though the public site has dropped it.
 */
export default async function PackagesListPage() {
  const { supabase } = await requireAdmin();
  const catalog = await getAdminCatalog(supabase);

  return (
    <AdminPage
      title="Paket"
      lede="Harga bertingkat menurut jumlah orang, foto, poin di kartu, dan daftar yang termasuk. Tekan Ubah untuk mengedit."
      action={
        <ActionLink href="/admin/packages/new" variant="primary" mark={<Glyph name="Plus" size={16} />}>
          Tambah paket
        </ActionLink>
      }
    >
      <CatalogTable
        kind="packages"
        editBase="/admin/packages"
        rows={catalog.packages.map(packageRow)}
        emptyText="Belum ada paket."
      />
    </AdminPage>
  );
}
