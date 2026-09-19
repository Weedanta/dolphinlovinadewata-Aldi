import type { MetadataRoute } from "next";
import { sitemapEntries } from "@/lib/seo";

/**
 * Every page a search should land on, in both languages, each one declaring
 * the other as its alternate so a crawler serves an Indonesian visitor the
 * Indonesian page, and each one listing the photographs it shows so they can
 * be found in Google Images. The link hub is not here: it is kept out of the
 * index.
 *
 * The entries are built in lib/seo.ts, beside the metadata they have to agree
 * with, so a page cannot be indexable in one file and missing from the other.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries();
}
