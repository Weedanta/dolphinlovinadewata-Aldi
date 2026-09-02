import { cn } from "@/lib/cn";

export function Divider({ className }: { className?: string }) {
  return (
    <hr
      className={cn("border-0 border-t border-current opacity-15", className)}
    />
  );
}
