import Image from "next/image";
import { cn } from "@/lib/cn";

/** The logo on its own, without the wordmark beside it. */
export function BrandMark({
  size = "md",
  className,
}: {
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <Image
      src="/brand/logo.png"
      alt=""
      width={229}
      height={283}
      draggable={false}
      className={cn("w-auto", size === "lg" ? "h-16" : "h-10", className)}
    />
  );
}
