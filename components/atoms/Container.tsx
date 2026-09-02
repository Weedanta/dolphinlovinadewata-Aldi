import { cn } from "@/lib/cn";

type ContainerProps = {
  children: React.ReactNode;
  width?: "default" | "narrow" | "wide";
  className?: string;
};

const widths = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

export function Container({
  children,
  width = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-5 sm:px-8", widths[width], className)}
    >
      {children}
    </div>
  );
}
