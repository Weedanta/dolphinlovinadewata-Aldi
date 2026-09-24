import Link from "next/link";
import {
  GoogleGlyph,
  InstagramGlyph,
  TikTokGlyph,
  WhatsAppGlyph,
} from "@/components/atoms/BrandGlyph";
import { BrandMark } from "@/components/atoms/BrandMark";
import { Cluster } from "@/components/atoms/Cluster";
import { Container } from "@/components/atoms/Container";
import { Divider } from "@/components/atoms/Divider";
import { Glyph } from "@/components/atoms/Glyph";
import { Grid } from "@/components/atoms/Grid";
import { Stack } from "@/components/atoms/Stack";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { href, navKeys, navLabel } from "@/lib/routes";
import { whatsAppLink } from "@/lib/whatsapp";

export function SiteFooter({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const year = new Date().getFullYear();

  return (
    /*
      The bottom action bar is fixed, so it cannot push anything: the clearance
      has to be reserved here or the bar sits on top of the copyright line. It
      is dropped at `lg`, where the bar gives way to the round dock.
    */
    <footer className="bg-lagoon-deep pb-24 text-foam lg:pb-0">
      <Container width="wide">
        <Stack gap="xl" className="py-16 sm:py-20">
          <Grid cols={3} gap="lg">
            <Stack gap="md">
              <Link
                href={href(locale, "home")}
                className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-105"
                aria-label={site.name}
              >
                <BrandMark size="lg" className="h-14" />
              </Link>
              <Stack gap="xs">
                <p className="font-display text-[1.75rem] leading-tight">
                  {site.name}
                </p>
                <p className="max-w-xs text-[14.5px] leading-relaxed text-foam/65">
                  {dict.footer.tagline}
                </p>
              </Stack>
            </Stack>

            <Stack gap="sm">
              <h2 className="text-[12.5px] font-bold tracking-[0.12em] text-foam">
                {dict.footer.exploreTitle}
              </h2>
              <Stack gap="xs" as="ul">
                {[...navKeys, "links" as const].map((key) => (
                  <li key={key}>
                    <Link
                      href={href(locale, key)}
                      className="inline-flex min-h-9 items-center text-[14.5px] text-foam/65 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-foam"
                    >
                      {navLabel(dict, key)}
                    </Link>
                  </li>
                ))}
              </Stack>
            </Stack>

            <Stack gap="sm">
              <h2 className="text-[12.5px] font-bold tracking-[0.12em] text-foam">
                {dict.footer.contactTitle}
              </h2>
              <Stack gap="xs" as="ul">
                <li>
                  <a
                    href={whatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-2 text-[14.5px] text-foam/65 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-foam"
                  >
                    <WhatsAppGlyph size={16} />
                    {dict.footer.whatsapp}
                  </a>
                </li>
                <li>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-2 text-[14.5px] text-foam/65 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-foam"
                  >
                    <InstagramGlyph size={16} />
                    {dict.footer.instagram}
                  </a>
                </li>
                <li>
                  <a
                    href={site.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-2 text-[14.5px] text-foam/65 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-foam"
                  >
                    <TikTokGlyph size={16} />
                    {dict.footer.tiktok}
                  </a>
                </li>
                <li>
                  <a
                    href={site.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-2 text-[14.5px] text-foam/65 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-foam"
                  >
                    <GoogleGlyph size={16} />
                    {dict.reviews.viewAll}
                  </a>
                </li>
              </Stack>

              <Stack gap="xs" className="pt-4">
                <h2 className="text-[12.5px] font-bold tracking-[0.12em] text-foam">
                  {dict.footer.meetingPointTitle}
                </h2>
                <a
                  href={site.meetingPointMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-[14.5px] text-foam/65 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-foam"
                >
                  <Glyph name="MapPin" size={16} className="mt-1" />
                  <span>{site.meetingPoint}</span>
                </a>
              </Stack>
            </Stack>
          </Grid>

          <Divider className="border-foam/40" />

          <Cluster justify="center" gap="sm">
            <p className="text-center text-xs text-foam/55">
              {year} {site.name}. {dict.footer.rights}
            </p>
          </Cluster>
        </Stack>
      </Container>
    </footer>
  );
}
