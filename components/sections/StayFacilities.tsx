import { Container } from "@/components/atoms/Container";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Stack } from "@/components/atoms/Stack";
import { FacilityCard } from "@/components/molecules/FacilityCard";
import { stayFacilities } from "@/content/stay";
import type { Dictionary } from "@/lib/i18n";

/** What the room has, in the same cards the boat's facilities are shown in. */
export function StayFacilities({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="shallow">
      <Container width="wide">
        <Stack gap="lg">
          <Reveal>
            <SectionHeading
              title={dict.stay.facilitiesTitle}
              lede={dict.stay.facilitiesLede}
            />
          </Reveal>
          <Grid cols={4} gap="md" as="ul">
            {stayFacilities.map((item, index) => {
              const copy =
                dict.stay.facilities[
                  item.id as keyof typeof dict.stay.facilities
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
  );
}
