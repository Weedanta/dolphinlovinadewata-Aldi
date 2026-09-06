"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cluster } from "@/components/atoms/Cluster";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { SegmentedToggle } from "@/components/atoms/SegmentedToggle";
import { Stack } from "@/components/atoms/Stack";
import { PackageCard } from "@/components/organisms/PackageCard";
import { packagesForBoat } from "@/content/packages";
import type { BoatType, Currency, Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";

/**
 * The five packages, split by the one distinction a reader actually makes
 * first: are you sharing the boat, or is it yours?
 *
 * Reading five cards to work that out was the whole problem. The open trip is
 * one card and the private boat is four, so the grid narrows rather than
 * leaving a lone card stranded in a three-column row.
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
  const shown = packagesForBoat(boat);

  const cols = shown.length === 1 ? 1 : shown.length % 3 === 0 ? 3 : 2;

  return (
    <Stack gap="lg">
      <Cluster gap="sm">
        <SegmentedToggle<BoatType>
          label={dict.packages.boatFilterLabel}
          value={boat}
          onChange={setBoat}
          options={[
            { value: "sharing", label: dict.packages.sharingTab, icon: "Users" },
            { value: "private", label: dict.packages.privateTab, icon: "Anchor" },
          ]}
        />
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
          <Grid
            cols={cols}
            gap="md"
            as="div"
            className={shown.length === 1 ? "mx-auto w-full max-w-xl" : undefined}
          >
            {shown.map((pkg, index) => (
              <Reveal key={pkg.id} order={index}>
                <PackageCard
                  pkg={pkg}
                  dict={dict}
                  locale={locale}
                  currency={currency}
                />
              </Reveal>
            ))}
          </Grid>
        </motion.div>
      </AnimatePresence>
    </Stack>
  );
}
