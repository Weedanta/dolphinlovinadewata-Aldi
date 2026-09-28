import { GoogleGlyph } from "@/components/atoms/BrandGlyph";
import { Cluster } from "@/components/atoms/Cluster";
import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";
import type { Review } from "@/content/reviews";

/**
 * Reviews are shown with the reviewer's name and the date they wrote them,
 * exactly as published on Google. No editing, no star graphics we did not earn.
 */
export function ReviewCard({
  review,
  locale,
}: {
  review: Review;
  locale: string;
}) {
  const written = new Date(review.date);
  const label = written.toLocaleDateString(
    locale === "id" ? "id-ID" : "en-GB",
    {
      year: "numeric",
      month: "long",
    },
  );

  return (
    <Surface
      as="li"
      tone="paper"
      padding="md"
      interactive
      className="flex flex-col gap-3"
    >
      <p className="text-pretty text-[14.5px] leading-relaxed text-ink/85">
        {review.body}
      </p>
      <Cluster gap="sm" justify="between" className="mt-auto pt-1">
        <Stack gap="none">
          <span className="text-sm font-medium">{review.name}</span>
          <time dateTime={review.date} className="text-xs text-ink-soft">
            {label}
          </time>
        </Stack>
        <GoogleGlyph size={16} />
      </Cluster>
    </Surface>
  );
}
