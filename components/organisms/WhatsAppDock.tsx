import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/lib/i18n";
import { whatsAppLink } from "@/lib/whatsapp";

/**
 * The one control that never leaves the screen.
 *
 * Chat is how this business is actually booked, so it is pinned to the bottom
 * right of every page rather than waiting at the end of the footer.
 *
 * It is `fixed`, and nothing in its ancestry may carry a transform, a filter
 * or a backdrop-filter, or it would anchor to that box instead of the viewport
 * — which is exactly the fault the mobile menu had. Rendered as a direct child
 * of body in the layout, it has no such ancestor.
 *
 * It is filled tide, not WhatsApp green. The palette is four colours and the
 * filled one means "act", so borrowing a fifth hue for one button would break
 * the only rule the colour system has. The mark carries the recognition.
 *
 * There is no entrance animation, deliberately. A control whose whole job is
 * to always be there must not depend on a frame ever being scheduled.
 */
export function WhatsAppDock({
  dict,
  message,
  className,
}: {
  dict: Dictionary;
  /** Prefills the chat, on a page that is about one thing in particular. */
  message?: string;
  className?: string;
}) {
  return (
    <a
      href={whatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.footer.whatsapp}
      title={dict.footer.whatsapp}
      className={cn(
        `fixed bottom-5 right-4 z-30 inline-flex size-14 items-center justify-center rounded-full
        bg-tide text-foam shadow-lift transition-transform duration-500
        ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:scale-105
        active:scale-95 sm:bottom-6 sm:right-6`,
        className,
      )}
    >
      <WhatsAppGlyph size={26} />
    </a>
  );
}
