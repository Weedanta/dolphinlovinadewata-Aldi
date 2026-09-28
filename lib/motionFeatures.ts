/*
  The animation engine, in a module of its own so it can be split into its own
  chunk and fetched after the page has hydrated. See `MotionProvider`.

  domMax rather than domAnimation because the header's active pill and the
  segmented toggles slide between items with `layoutId`, which needs the
  layout feature.
*/
export { domMax as default } from "motion/react";
