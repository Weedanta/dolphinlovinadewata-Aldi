import { Container } from "@/components/atoms/Container";
import { LoadingAnnounce } from "@/components/atoms/LoadingAnnounce";
import { Skeleton } from "@/components/atoms/Skeleton";
import { Stack } from "@/components/atoms/Stack";

/**
 * The link hub's own placeholder. It has no header and no footer, so it cannot
 * borrow the one from the (site) group: this is a column of seven rows on deep
 * water, which is exactly the shape the real page settles into.
 */
export default function LinksLoading() {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-live="polite"
      className="flex min-h-svh flex-1 flex-col justify-center bg-abyss py-16 sm:py-20"
    >
      <LoadingAnnounce />
      <Container width="narrow">
        <Stack gap="lg" className="mx-auto max-w-md">
          <Stack gap="sm" align="center">
            <Skeleton tone="deep" radius="pill" className="size-16" />
            <Skeleton tone="deep" radius="pill" className="h-7 w-56" />
            <Skeleton tone="deep" radius="pill" className="h-4 w-full max-w-xs" />
          </Stack>
          <Stack gap="sm">
            {[0, 1, 2, 3, 4, 5, 6].map((slot) => (
              <Skeleton key={slot} tone="deep" radius="core" className="h-[4.5rem]" />
            ))}
          </Stack>
        </Stack>
      </Container>
    </section>
  );
}
