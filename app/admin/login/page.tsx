import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignOutForm } from "@/components/admin/AdminNav";
import { LoginForm } from "@/components/admin/LoginForm";
import { Container } from "@/components/atoms/Container";
import { Prose } from "@/components/atoms/Prose";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";
import { PageIntro } from "@/components/sections/PageIntro";
import { getSessionAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Masuk" };

/**
 * An admin who is already signed in is moved straight on. Someone signed in
 * without admin rights is told why they cannot enter, and offered the way out,
 * instead of being bounced between this page and the panel.
 */
export default async function AdminLoginPage() {
  const session = await getSessionAdmin();
  if (session.isAdmin) redirect("/admin");

  return (
    <>
      <PageIntro
        title="Masuk Admin"
        lede="Khusus untuk pengelola Dolphin Lovina Dewata."
      />
      <Section tone="foam" grow size="tight">
        <Container width="narrow">
          <Surface tone="paper" padding="lg" bezel>
            {session.user ? (
              <Stack gap="md">
                <Prose>
                  Akun {session.user.email} belum terdaftar sebagai admin. Minta pemilik situs
                  menambahkannya, atau keluar lalu masuk dengan akun lain.
                </Prose>
                <SignOutForm />
              </Stack>
            ) : (
              <LoginForm />
            )}
          </Surface>
        </Container>
      </Section>
    </>
  );
}
