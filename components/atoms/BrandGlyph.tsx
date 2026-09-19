/**
 * lucide dropped brand marks in version 1, so WhatsApp, Instagram and TikTok
 * are drawn here rather than pulled from an icon set.
 *
 * Each mark takes the colour of the text around it by default, which is what
 * the footer and the buttons want. `brand` paints it in the app's own colours
 * instead, for the link hub, where each row stands for a different app and the
 * reader finds theirs by colour before reading the label. Those colours belong
 * to the apps, not to the site, so they are the one place a hex is written into
 * a component, and they stay inside this file.
 */
const WHATSAPP_GREEN = "#25D366";
const TIKTOK_CYAN = "#25F4EE";
const TIKTOK_RED = "#FE2C55";
const INSTAGRAM_GRADIENT_ID = "brand-glyph-instagram";

type BrandGlyphProps = {
  size?: number;
  className?: string;
  /** Paint the mark in the app's own colours instead of the surrounding text. */
  brand?: boolean;
};

export function WhatsAppGlyph({ size = 20, className, brand }: BrandGlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={brand ? WHATSAPP_GREEN : "currentColor"}
      aria-hidden
      className={className}
    >
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.86 9.86 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.17 8.17 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.21-8.24 8.21Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.53.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.41.09-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.16 0-.43.06-.65.31-.22.24-.85.83-.85 2.03s.87 2.35.99 2.51c.12.16 1.72 2.62 4.16 3.67.58.25 1.03.4 1.39.51.58.19 1.11.16 1.53.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export function InstagramGlyph({ size = 20, className, brand }: BrandGlyphProps) {
  /*
    The gradient is laid out in the icon's own 24-unit space rather than each
    shape's bounding box, so the frame, the lens and the dot read as one sweep
    of colour instead of three. The id is fixed: every copy on a page defines
    the same gradient, so whichever one the browser resolves paints the same.
  */
  const paint = brand ? `url(#${INSTAGRAM_GRADIENT_ID})` : "currentColor";

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={paint}
      strokeWidth={brand ? 2 : 1.6}
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      {brand ? (
        <defs>
          <linearGradient
            id={INSTAGRAM_GRADIENT_ID}
            gradientUnits="userSpaceOnUse"
            x1="3"
            y1="21"
            x2="21"
            y2="3"
          >
            <stop offset="0" stopColor="#FEDA75" />
            <stop offset="0.3" stopColor="#FA7E1E" />
            <stop offset="0.55" stopColor="#D62976" />
            <stop offset="0.8" stopColor="#962FBF" />
            <stop offset="1" stopColor="#4F5BD5" />
          </linearGradient>
        </defs>
      ) : null}
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill={paint} stroke="none" />
    </svg>
  );
}

const TIKTOK_NOTE =
  "M16.5 2h-3.2v13.3a2.4 2.4 0 1 1-2-2.37V9.68a5.6 5.6 0 1 0 5.2 5.58V8.6a6.8 6.8 0 0 0 4 1.28V6.66A3.66 3.66 0 0 1 16.5 3.1V2Z";

export function TikTokGlyph({ size = 20, className, brand }: BrandGlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden
      className={className}
    >
      {/*
        The app's mark is the note printed three times: cyan pushed up and
        left, red pushed down and right, and the note itself on top. The top
        copy keeps the text colour rather than a fixed black, so the mark stays
        legible when its row turns to deep water on hover.
      */}
      {brand ? (
        <>
          <path d={TIKTOK_NOTE} fill={TIKTOK_CYAN} transform="translate(-0.7 -0.7)" />
          <path d={TIKTOK_NOTE} fill={TIKTOK_RED} transform="translate(0.7 0.7)" />
        </>
      ) : null}
      <path d={TIKTOK_NOTE} />
    </svg>
  );
}

export function GoogleGlyph({
  size = 18,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden
      className={className}
    >
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.5 5.5 0 0 1-2.39 3.61v3h3.86c2.26-2.08 3.58-5.15 3.58-8.8Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.08 7.94-2.91l-3.86-3a7.2 7.2 0 0 1-10.75-3.79H1.35v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.33 14.3a7.2 7.2 0 0 1 0-4.6V6.62H1.35a12 12 0 0 0 0 10.77l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.35 6.62l3.98 3.09A7.2 7.2 0 0 1 12 4.75Z"
      />
    </svg>
  );
}

export function GoogleMapsGlyph({
  size = 20,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const width = Math.round((size * 92.3) / 132.3);
  return (
    <svg
      viewBox="0 0 92.3 132.3"
      width={width}
      height={size}
      aria-hidden
      className={className}
    >
      <path
        fill="#1a73e8"
        d="M60.2 2.2C55.8.8 51 0 46.1 0 32 0 19.3 6.4 10.8 16.5l21.8 18.3L60.2 2.2z"
      />
      <path
        fill="#ea4335"
        d="M10.8 16.5C4.1 24.5 0 34.9 0 46.1c0 8.7 1.7 15.7 4.6 22l28-33.3-21.8-18.3z"
      />
      <path
        fill="#4285f4"
        d="M46.2 28.5c9.8 0 17.7 7.9 17.7 17.7 0 4.3-1.6 8.3-4.2 11.4 0 0 13.9-16.6 27.5-32.7-5.6-10.8-15.3-19-27-22.7L32.6 34.8c3.3-3.8 8.1-6.3 13.6-6.3"
      />
      <path
        fill="#fbbc04"
        d="M46.2 63.8c-9.8 0-17.7-7.9-17.7-17.7 0-4.3 1.5-8.3 4.1-11.3l-28 33.3c4.8 10.6 12.8 19.2 21 29.9l34.1-40.5c-3.3 3.9-8.1 6.3-13.5 6.3"
      />
      <path
        fill="#34a853"
        d="M59.1 109.2c15.4-24.1 33.3-35 33.3-63 0-7.7-1.9-14.9-5.2-21.3L25.6 98c2.6 3.4 5.3 7.3 7.9 11.3 9.4 14.5 6.8 23.1 12.8 23.1s3.4-8.7 12.8-23.2"
      />
    </svg>
  );
}

