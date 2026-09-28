import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { CatalogProvider } from "@/components/providers/CatalogProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import { QuoteProvider } from "@/components/providers/QuoteProvider";
import { site } from "@/content/site";
import { SkipLink } from "@/components/atoms/SkipLink";
import { getCatalog } from "@/lib/catalog";
import { defaultPackageId } from "@/lib/catalog/select";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { getUsdRate } from "@/lib/rates";
import { pageDescription } from "@/lib/seo";
import "../globals.css";

/*
  One typeface carries the whole site. Plus Jakarta Sans was drawn in Jakarta,
  it has a full weight range, and its bold cuts are square enough to hold a
  display line without a second family being brought in to do it.

  Geist Mono is kept for one job only: clock times and currency codes, where
  the figures have to line up in a column.
*/
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});


export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const known = isLocale(locale) ? locale : "id";
  const dict = getDictionary(known);
  const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name}, ${dict.footer.tagline}`,
      template: `%s | ${site.name}`,
    },
    /*
      The fallback for a route with no description of its own, which in
      practice is the 404 page. It goes through the same helper every page
      uses: the raw dictionary string still carries its {from} placeholder, and
      that placeholder was being shipped to the 404 page verbatim.
    */
    description: pageDescription(known, "home", await getCatalog()),
    applicationName: site.name,
    /*
      Deliberately no canonical and no og:url here.

      Metadata is inherited, so anything this layout declares becomes the answer
      for every route underneath it that does not override the whole field. A
      canonical of /id sitting here meant /id/about, /id/package and the rest
      were all telling a crawler they were the home page. Each page now writes
      its own set through lib/seo.ts, and the layout only carries what is
      genuinely true of all of them.
    */
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: known === "id" ? "id_ID" : "en_GB",
    },
    twitter: { card: "summary_large_image" },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    /*
      Search Console's HTML tag check. The token is read from the environment
      (GOOGLE_SITE_VERIFICATION in the Vercel project settings) so it is set
      once per deployment instead of committed. Unset, no tag is written.
    */
    ...(googleVerification ? { verification: { google: googleVerification } } : {}),
    // Safari turns anything that looks like a phone number into a tel: link in
    // a blue that is not on the palette. The numbers in this copy are clock
    // times and prices, so the detection is only ever wrong here.
    formatDetection: { telephone: false },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * This is the root layout. The html tag lives inside the locale segment so the
 * lang attribute can follow the route, which is the pattern the Next 16
 * internationalization guide documents.
 *
 * data-scroll-behavior is required because Next 16 no longer overrides
 * scroll-behavior during navigation on its own.
 *
 * The header, the footer and the WhatsApp dock are deliberately NOT here. They
 * belong to the (site) group, so that /links can opt out of the whole chrome
 * and stand on its own as a full bleed link hub. Everything shared by both
 * groups, the fonts, the grain, the skip link and the two providers, stays.
 */
export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const [usdRate, catalog] = await Promise.all([getUsdRate(), getCatalog()]);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-foam">
        {/*
          Entrance animations are rendered from the server in their starting
          state, which means a headline sits at translateY(110%) and a section
          sits at opacity 0 until the script hydrates them. If that script
          never arrives the page is blank, so this hands every one of them back
          to the reader instead.
        */}
        <noscript>
          <style>{".js-anim{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <span className="grain" aria-hidden />
        <SkipLink label={dict.common.skipToContent} />
        <PreferencesProvider locale={locale} usdRate={usdRate}>
          <CatalogProvider catalog={catalog}>
            <QuoteProvider defaultPackageId={defaultPackageId(catalog)}>
              <MotionProvider>{children}</MotionProvider>
            </QuoteProvider>
          </CatalogProvider>
        </PreferencesProvider>
      </body>
    </html>
  );
}
