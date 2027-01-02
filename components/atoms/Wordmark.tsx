import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/*
  The name does not fit beside the mark on a phone. Measured in the rail's own
  font it wants 133px at 12px, and the capsule leaves 129px at 375 wide, so the
  single line that used to be there was hidden below `sm` and the brand simply
  vanished on the one screen size most visitors arrive on.

  Between `lg` and `xl` the same thing happens for another reason: the full
  navigation is on the rail from `lg`, and six labels leave the brand about
  120px, so the one line name ran underneath the first link.

  It is set in two lines at both sizes instead. Split off the last word rather
  than hardcoding the halves, so `site.name` stays the only place the name is written.
*/
const words = site.name.trim().split(/\s+/);
const lead = words.slice(0, -1).join(" ");
const tail = words[words.length - 1];

export function Wordmark({
  href,
  onDark = false,
}: {
  href: string;
  onDark?: boolean;
}) {
  return (
    <Link href={href} className="group inline-flex min-w-0 items-center gap-2.5">
      <Image
        src="/brand/logo.png"
        alt=""
        width={229}
        height={283}
        draggable={false}
        className="h-8 w-auto shrink-0 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:scale-105"
        priority
      />
      {/*
        One accessible name for the link, then a purely visual lockup. Reading
        the two lines as separate spans would otherwise announce the brand
        twice on the phone layout.
      */}
      <span className="sr-only">{site.name}</span>
      <span
        aria-hidden
        className={cn(
          "hidden min-w-0 flex-col font-display font-bold leading-[1.12] min-[360px]:flex",
          onDark ? "text-foam" : "text-ink",
        )}
      >
        <span className="whitespace-nowrap text-[12px] tracking-[-0.03em] sm:max-lg:hidden xl:hidden">{lead}</span>
        <span className="text-[12px] tracking-[-0.03em] sm:max-lg:hidden xl:hidden">{tail}</span>
        <span className="hidden whitespace-nowrap text-[15px] tracking-[-0.02em] sm:max-lg:inline xl:inline">
          {site.name}
        </span>
      </span>
    </Link>
  );
}
