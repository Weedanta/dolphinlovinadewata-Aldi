import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPage } from "@/components/admin/AdminPage";
import { PackageForm } from "@/components/admin/PackageForm";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Glyph } from "@/components/atoms/Glyph";
import { getAdminCatalog } from "@/lib/catalog/admin";
import { blankPackage, nextSortOrder } from "@/lib/catalog/blank";
import { withPhotoPath } from "@/lib/catalog/mappers";
import { requireAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Paket" };

export default async function PackageEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  const catalog = await getAdminCatalog(supabase);

  const isNew = id === "new";
  const existing = catalog.packages.find((pkg) => pkg.id === id);
  if (!isNew && !existing) notFound();

  const initial = existing ? withPhotoPath(existing) : blankPackage(nextSortOrder(catalog.packages));

  return (
    <AdminPage
      narrow
      title={isNew ? "Paket Baru" : "Ubah Paket"}
      lede={existing ? existing.name.id : "Isi nama, harga, dan yang termasuk. Foto bisa menyusul."}
      back={
        <ActionLink
          href="/admin/packages"
          variant="quiet"
          size="sm"
          mark={<Glyph name="ChevronLeft" size={16} />}
          className="self-start"
        >
          Kembali ke daftar
        </ActionLink>
      }
    >
      <PackageForm key={initial.id} initial={initial} isNew={isNew} />
    </AdminPage>
  );
}
