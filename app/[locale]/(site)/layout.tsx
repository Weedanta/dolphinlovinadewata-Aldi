import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { SiteHeader } from "@/components/organisms/SiteHeader";
import { StickyCta } from "@/components/organisms/StickyCta";
import { getDictionary, isLocale } from "@/lib/i18n";

/**
 * The chrome every ordinary route wears: the header, the footer and the
 * floating WhatsApp dock, wrapped around the main landmark the skip link aims
 * at.
 *
 * It is a route group rather than the locale layout because /links is a link
 * hub in the Linktree shape, and a hub that carries a navigation bar and a
 * footer is not a hub any more. That page sits outside this group and brings
 * its own main landmark.
 */
export default async function SiteLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <>
      <SiteHeader locale={locale} dict={dict} />
      <main id="content" className="flex flex-1 flex-col">
        {children}
      </main>
      <SiteFooter locale={locale} dict={dict} />
      <StickyCta locale={locale} dict={dict} />
    </>
  );
}
