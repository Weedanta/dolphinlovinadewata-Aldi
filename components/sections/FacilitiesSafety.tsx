import { Container } from "@/components/atoms/Container";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { FacilityCard } from "@/components/molecules/FacilityCard";
import { facilities, safety } from "@/content/facilities";
import type { Dictionary } from "@/lib/i18n";

/**
 * Two bands rather than one long list.
 *
 * What is on the boat is shown in daylight on sand; how the boat is run is
 * shown on deep water underneath it. Splitting them by ground is what lets a
 * visitor tell at a glance that the second set is a different kind of promise,
 * without either set needing a paragraph to explain itself.
 */
export function FacilitiesSafety({ dict }: { dict: Dictionary }) {
  return (
    <>
      <Section tone="shallow" id="facilities">
        <Container width="wide">
          <Stack gap="lg">
            <Reveal>
              <SectionHeading
                title={dict.facilities.title}
                lede={dict.facilities.lede}
              />
            </Reveal>
            {/*
              Four across, because there are eight of these. At three they
              would land as three, three and a stranded pair, and the last row
              would read as an afterthought rather than the end of the list.
            */}
            <Grid cols={4} gap="md" as="ul">
              {facilities.map((item, index) => {
                const copy =
                  dict.facilities.items[
                    item.id as keyof typeof dict.facilities.items
                  ];
                return (
                  <Reveal
                    key={item.id}
                    as="li"
                    order={index % 4}
                    className="h-full"
                  >
                    <FacilityCard
                      icon={item.icon}
                      title={copy.title}
                      body={copy.body}
                    />
                  </Reveal>
                );
              })}
            </Grid>
          </Stack>
        </Container>
      </Section>

      <Section tone="abyss">
        <Container width="wide">
          <Stack gap="lg">
            <Reveal>
              <SectionHeading
                title={dict.facilities.safetyTitle}
                lede={dict.facilities.safetyLede}
                onDark
              />
            </Reveal>
            <Grid cols={4} gap="md" as="ul">
              {safety.map((item, index) => {
                const copy =
                  dict.facilities.safetyItems[
                    item.id as keyof typeof dict.facilities.safetyItems
                  ];
                return (
                  <Reveal
                    key={item.id}
                    as="li"
                    order={index}
                    className="h-full"
                  >
                    <FacilityCard
                      icon={item.icon}
                      title={copy.title}
                      body={copy.body}
                      tone="dark"
                    />
                  </Reveal>
                );
              })}
            </Grid>
          </Stack>
        </Container>
      </Section>
    </>
  );
}
