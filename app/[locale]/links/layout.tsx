/**
 * The link hub deliberately has no header and no footer.
 *
 * It is the address handed out on Instagram and printed on the boat, and it is
 * opened almost entirely on a phone. A navigation bar over it would offer a
 * second way to do what the seven cards already do, and a footer under it would
 * push them off the screen. So the chrome lives in the (site) group and this
 * route brings only the main landmark the skip link aims at.
 */
export default function LinksLayout({ children }: LayoutProps<"/[locale]/links">) {
  return (
    <main id="content" className="flex flex-1 flex-col">
      {children}
    </main>
  );
}
