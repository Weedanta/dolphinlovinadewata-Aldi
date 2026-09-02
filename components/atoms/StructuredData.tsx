/**
 * Search engines read tours as TouristTrip. Emitting the real price bands and
 * the real meeting point means the result page can show them without a person
 * having to click through.
 */
export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // The payload is built from our own typed content, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
