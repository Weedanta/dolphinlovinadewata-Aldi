import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Camera,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudSun,
  Coffee,
  Croissant,
  Fish,
  Glasses,
  Info,
  Globe,
  LifeBuoy,
  ListChecks,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Pencil,
  Plus,
  Sailboat,
  Ship,
  Hotel,
  ShieldCheck,
  ShowerHead,
  Star,
  TriangleAlert,
  Sunrise,
  Toilet,
  Trash2,
  TreePalm,
  UserRound,
  Users,
  UtensilsCrossed,
  Waves,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";

const glyphs = {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Camera,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudSun,
  Coffee,
  Croissant,
  Fish,
  Glasses,
  Info,
  Globe,
  LifeBuoy,
  ListChecks,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Pencil,
  Plus,
  Sailboat,
  Ship,
  Hotel,
  ShieldCheck,
  ShowerHead,
  Star,
  TriangleAlert,
  Sunrise,
  Toilet,
  Trash2,
  TreePalm,
  UserRound,
  Users,
  UtensilsCrossed,
  Waves,
  X,
} as const;

export type GlyphName = keyof typeof glyphs;

/**
 * Every icon on the site comes through here. Icons are decorative unless a
 * label is supplied, so they are hidden from assistive technology by default.
 */
export function Glyph({
  name,
  size = 20,
  label,
  className,
}: {
  name: GlyphName;
  size?: number;
  label?: string;
  className?: string;
}) {
  const Component = glyphs[name];
  return (
    <Component
      size={size}
      strokeWidth={1.6}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      className={cn("shrink-0", className)}
    />
  );
}
