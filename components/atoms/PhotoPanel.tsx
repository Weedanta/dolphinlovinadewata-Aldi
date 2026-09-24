import Image from "next/image";
import { cn } from "@/lib/cn";

type PhotoPanelProps = {
  children: React.ReactNode;
  /** The photograph laid under the panel's copy. */
  src: string;
  className?: string;
};

/**
 * A rounded deep water panel whose ground is a photograph. The picture is
 * decoration behind a call to action, so it carries an empty alt, and the
 * scrim over it is heavy enough that the copy never depends on which part of
 * the frame it lands on.
 */
export function PhotoPanel({ children, src, className }: PhotoPanelProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[var(--radius-shell)] bg-abyss text-foam shadow-lift",
        "px-7 py-10 sm:px-12 sm:py-14",
        className,
      )}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1280px) 1200px, 100vw"
        draggable={false}
        className="-z-20 object-cover object-center"
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-scrim-cta" />
      {children}
    </div>
  );
}
