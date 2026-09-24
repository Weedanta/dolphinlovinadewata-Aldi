import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";

/*
  The admin panel is its own root layout. The site's root layout lives inside
  the locale segment, because its <html lang> has to follow the route, and
  /admin has no locale: it is in Indonesian only and never indexed. Two root
  layouts are allowed when neither sits above the other, and the cost is that
  moving between the site and the panel is a full page load, which is right
  for two different applications.

  The faces are the same two the site uses, so the panel does not look like a
  different product.
*/
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-foam">{children}</body>
    </html>
  );
}
