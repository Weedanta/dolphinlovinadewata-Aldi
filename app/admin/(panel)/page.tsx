import { redirect } from "next/navigation";

/** The panel opens on its first list; the sidebar reaches the other two. */
export default function AdminHomePage() {
  redirect("/admin/packages");
}
