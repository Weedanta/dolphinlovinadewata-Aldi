import { Container } from "@/components/atoms/Container";
import { LoadingAnnounce } from "@/components/atoms/LoadingAnnounce";
import { Section } from "@/components/atoms/Section";
import { Skeleton } from "@/components/atoms/Skeleton";
import { Stack } from "@/components/atoms/Stack";

/**
 * What stands in while a route in this group is being fetched.
 *
 * It is shaped like the pages themselves rather than like a spinner: every
 * route other than home opens on a deep water band carrying a title, and then
 * a light section of cards. Matching that shape means the real page settles
 * into the same silhouette instead of replacing a centred dot, and nothing on
 * screen jumps when it arrives.
 *
 * `role="status"` with a polite live region is the one announcement made here.
 * The blocks themselves are aria-hidden, so a screen reader is told "loading"
 * once rather than being read a list of empty boxes.
 */
export default function SiteLoading() {
  return (
    <div role="status" aria-busy="true" aria-live="polite">
      <LoadingAnnounce />

      <Section tone="abyss" size="tight" className="-mt-[4.75rem] pt-28 sm:pt-36">
        <Container width="wide">
          <Stack gap="sm" className="max-w-3xl">
            <Skeleton tone="deep" radius="pill" className="h-11 w-4/5 sm:h-14" />
            <Skeleton tone="deep" radius="pill" className="h-11 w-3/5 sm:h-14" />
            <Skeleton tone="deep" radius="pill" className="mt-3 h-4 w-full max-w-xl" />
            <Skeleton tone="deep" radius="pill" className="h-4 w-2/3 max-w-md" />
          </Stack>
        </Container>
      </Section>

      <Section tone="foam">
        <Container width="wide">
          <Stack gap="lg">
            <Skeleton radius="pill" className="h-6 w-52" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((slot) => (
                <Skeleton key={slot} radius="shell" className="h-64" />
              ))}
            </div>
          </Stack>
        </Container>
      </Section>
    </div>
  );
}
