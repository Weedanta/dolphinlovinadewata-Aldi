import { cn } from "@/lib/cn";

const sizes = {
  sm: "max-w-2xl text-[14.5px] leading-relaxed opacity-65",
  md: "max-w-2xl text-[17px] leading-relaxed opacity-75",
  lg: "max-w-xl text-[19px] leading-[1.55] opacity-75 sm:text-[20px]",
};

/** Body copy at a comfortable measure. */
export function Prose({
  children,
  size = "md",
  className,
}: {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <p className={cn("text-pretty", sizes[size], className)}>{children}</p>
  );
}
