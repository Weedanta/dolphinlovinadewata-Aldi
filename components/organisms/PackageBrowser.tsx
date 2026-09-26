"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cluster } from "@/components/atoms/Cluster";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { SegmentedToggle } from "@/components/atoms/SegmentedToggle";
import { Stack } from "@/components/atoms/Stack";
import { PackageTile } from "@/components/organisms/PackageTile";
import { useCatalog } from "@/components/providers/CatalogProvider";
import type { BoatType, Currency, Locale } from "@/content/types";
import { packagesForBoat } from "@/lib/catalog/select";
import type { Dictionary } from "@/lib/i18n";

const PERK_ICONS: Record<BoatType, GlyphName[]> = {
  sharing: ["Star", "ShieldCheck", "Users"],
  private: ["Sailboat", "ShieldCheck", "Users"],
};

/**
 * The packages, split by the one distinction a reader actually makes first:
 * are you sharing the boat, or is it yours?
 *
 * Each package is a compact card, so the whole private range fits one row on a
 * wide screen and the reader compares five photos and five prices at a glance.
 * The detail of any one of them opens over the page.
 */
export function PackageBrowser({
  locale,
  dict,
  currency,
}: {
  locale: Locale;
  dict: Dictionary;
  currency: Currency;
}) {
  // The open trip opens the list because it is the cheapest way onto a boat
  // and the one a reader arriving cold is most likely to be pricing.
  const [boat, setBoat] = useState<BoatType>("sharing");
  const catalog = useCatalog();
  const shown = packagesForBoat(catalog, boat);

  const cols = shown.length >= 5 ? 5 : shown.length === 4 ? 4 : 3;
  const boatLabel = boat === "sharing" ? dict.packages.sharingTab : dict.packages.privateTab;
  const perks = boat === "sharing" ? dict.packages.sharingPerks : dict.packages.privatePerks;

  return (
    <Stack gap="lg">
      <Cluster gap="md" justify="between" wrap>
        <SegmentedToggle<BoatType>
          label={dict.packages.boatFilterLabel}
          value={boat}
          onChange={setBoat}
          options={[
            { value: "sharing", label: dict.packages.sharingTab, icon: "Users" },
            { value: "private", label: dict.packages.privateTab, icon: "Anchor" },
          ]}
        />
        <Cluster as="ul" gap="md" wrap>
          {perks.map((perk, index) => (
            <li key={perk} className="flex max-w-[11rem] items-center gap-2.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-tide shadow-float">
                <Glyph name={PERK_ICONS[boat][index] ?? "Check"} size={17} />
              </span>
              <span className="text-[12.5px] leading-snug text-ink-soft">{perk}</span>
            </li>
          ))}
        </Cluster>
      </Cluster>

      <AnimatePresence mode="wait">
        <motion.div
          key={boat}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
          className="w-full"
        >
          <Stack gap="lg">
            <Stack gap="xs">
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.1rem)] leading-tight">
                {dict.packages.heading.replace("{boat}", boatLabel)}
              </h2>
              <p className="text-[14.5px] text-ink-soft">
                {boat === "sharing" ? dict.packages.sharingLede : dict.packages.privateLede}
              </p>
            </Stack>

            {shown.length === 1 ? (
              <Cluster justify="center" className="w-full">
                <div className="w-full max-w-sm sm:max-w-md">
                  <Reveal order={0} className="h-full">
                    <PackageTile pkg={shown[0]} dict={dict} locale={locale} currency={currency} />
                  </Reveal>
                </div>
              </Cluster>
            ) : (
              <Grid cols={cols} gap="sm" as="div">
                {shown.map((pkg, index) => (
                  <Reveal key={pkg.id} order={index} className="h-full">
                    <PackageTile pkg={pkg} dict={dict} locale={locale} currency={currency} />
                  </Reveal>
                ))}
              </Grid>
            )}
          </Stack>
        </motion.div>
      </AnimatePresence>
    </Stack>
  );
}
