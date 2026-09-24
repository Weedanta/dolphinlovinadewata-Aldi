import Image from "next/image";

/**
 * A closing call to action printed over a photograph, as a rounded plate
 * seated on the paper. The copy and actions sit on the darkened left.
 */
export function PhotoCtaBand({
  src,
  title,
  lede,
  actions,
}: {
  src: string;
  title: string;
  lede: string;
  actions: React.ReactNode;
}) {
  return (
    <div className="relative isolate overflow-hidden rounded-[var(--radius-shell)] bg-abyss text-foam shadow-lift">
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1280px) 1216px, 100vw"
        className="-z-20 object-cover object-[center_45%]"
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-scrim-hero" />

      <div className="flex max-w-2xl flex-col gap-4 px-7 py-10 sm:px-12 sm:py-14">
        <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.02] text-balance">
          {title}
        </h2>
        <p className="text-pretty text-[15.5px] leading-relaxed text-foam/85">
          {lede}
        </p>
        <div className="flex flex-wrap gap-3 pt-3">{actions}</div>
      </div>
    </div>
  );
}
