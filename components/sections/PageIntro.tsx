import { Container } from "@/components/atoms/Container";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";

/**
 * The opening of every page other than home.
 *
 * There is no photograph and no stage here. Only the home page gets a hero; an
 * inner page opens on a deep water band carrying its title, which gives the
 * route an identity without repeating the same picture-beside-a-heading
 * gesture four more times.
 *
 * The band is tight on purpose. The reason a visitor opened this page is the
 * content underneath it, so the title should be something they read on the way
 * past rather than a screen they have to scroll through.
 */
export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string;
  title: string;
  lede: string;
}) {
  return (
    <Section tone="abyss" size="tight" className="-mt-[4.75rem] pt-28 sm:pt-36">
      <Container width="wide">
        <Reveal>
          <Stack gap="sm" className="max-w-3xl">
            {eyebrow ? <Eyebrow onDark>{eyebrow}</Eyebrow> : null}
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.96] text-balance">
              {title}
            </h1>
            <p className="max-w-xl text-pretty text-[17px] leading-relaxed text-foam/70 sm:text-[18px]">
              {lede}
            </p>
          </Stack>
        </Reveal>
      </Container>
    </Section>
  );
}
