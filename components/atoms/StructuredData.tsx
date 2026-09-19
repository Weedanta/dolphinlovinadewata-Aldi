import { serializeJsonLd } from "@/lib/structuredData";

/**
 * The page's JSON-LD graph, which is how search engines read the business, the
 * trips and their prices, and the breadcrumb without having to infer them.
 *
 * The payload is built from our own typed content, never from user input, and
 * it is escaped all the same: a "<" in any string could otherwise close the
 * script element it is written into.
 */
export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
