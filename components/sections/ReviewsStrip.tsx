import { GoogleGlyph } from "@/components/atoms/BrandGlyph";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Cluster } from "@/components/atoms/Cluster";
import { Container } from "@/components/atoms/Container";
import { Glyph } from "@/components/atoms/Glyph";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { ReviewCard } from "@/components/molecules/ReviewCard";
import { reviews } from "@/content/reviews";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";

export function ReviewsStrip({
  dict,
  locale,
  limit = 6,
}: {
  dict: Dictionary;
  locale: Locale;
  limit?: number;
}) {
  return (
    <Section tone="foam">
      <Container width="wide">
        <Stack gap="lg">
          <Reveal>
            <Cluster justify="between" align="end" gap="md">
              <Stack gap="sm">
                <SectionHeading title={dict.reviews.title} />
                <Cluster gap="xs" align="center">
                  <GoogleGlyph size={18} />
                  <span className="text-sm font-medium">
                    {dict.reviews.rating}
                  </span>
                  {Array.from({ length: site.reviewRating }).map((_, index) => (
                    <Glyph
                      key={index}
                      name="Star"
                      size={14}
                      className="fill-tide text-tide"
                    />
                  ))}
                  <span aria-hidden className="text-sm opacity-40">
                    ·
                  </span>
                  <span className="text-sm opacity-65">
                    {dict.reviews.basedOn}
                  </span>
                </Cluster>
              </Stack>
              <ActionLink
                href={site.googleReviewsUrl}
                variant="outline"
                external
                icon="ArrowUpRight"
              >
                {dict.reviews.viewAll}
              </ActionLink>
            </Cluster>
          </Reveal>

          <Grid cols={3} gap="md" as="ul">
            {reviews.slice(0, limit).map((review) => (
              <ReviewCard key={review.name} review={review} locale={locale} />
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  );
}
