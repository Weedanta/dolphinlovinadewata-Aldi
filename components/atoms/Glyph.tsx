import {
  AirVent,
  Anchor,
  Armchair,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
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
  Shirt,
  ShowerHead,
  Star,
  TriangleAlert,
  Sunrise,
  Toilet,
  Trash2,
  TreePalm,
  Tv,
  UserRound,
  Users,
  UtensilsCrossed,
  Wallet,
  Waves,
  Wind,
  X,
  createLucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

/*
  An adult holding a child's hand. Lucide has a baby and a single standing
  figure but no pair, and the children-travel-free card needs to read as
  "bring the family" rather than "infants only". Drawn on Lucide's 24px grid
  with the same round caps, so it sits beside the stock set without a seam.
*/
const Family = createLucideIcon("family", [
  ["circle", { cx: "7.5", cy: "4", r: "2", key: "adult-head" }],
  ["path", { d: "M7.5 8v6", key: "adult-body" }],
  ["path", { d: "m4.5 22 3-8 3 8", key: "adult-legs" }],
  ["path", { d: "M7.5 9.5 3.5 13", key: "adult-arm" }],
  ["path", { d: "m7.5 9.5 5 3.5 5 1", key: "held-hands" }],
  ["circle", { cx: "17.5", cy: "10.5", r: "1.75", key: "child-head" }],
  ["path", { d: "M17.5 14v4", key: "child-body" }],
  ["path", { d: "m15.5 22 2-4 2 4", key: "child-legs" }],
  ["path", { d: "m17.5 14.5 3 2.5", key: "child-arm" }],
]);

const glyphs = {
  AirVent,
  Anchor,
  Armchair,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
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
  Family,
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
  Shirt,
  ShowerHead,
  Star,
  TriangleAlert,
  Sunrise,
  Toilet,
  Trash2,
  TreePalm,
  Tv,
  UserRound,
  Users,
  UtensilsCrossed,
  Wallet,
  Waves,
  Wind,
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
