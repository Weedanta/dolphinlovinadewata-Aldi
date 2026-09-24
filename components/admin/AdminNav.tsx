"use client";

import { signOut } from "@/app/admin/login/actions";
import { ActionButton } from "@/components/atoms/ActionButton";

/**
 * Sign out is a form so it works before any script has loaded. The panel's
 * navigation itself lives in AdminSidebar.
 */
export function SignOutForm({ className }: { className?: string }) {
  return (
    <form action={signOut}>
      <ActionButton type="submit" variant="onDark" size="sm" className={className}>
        Keluar
      </ActionButton>
    </form>
  );
}
