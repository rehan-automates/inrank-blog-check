import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: SITE_NAME,
  description: "Learn about Harbor Lane Coffee and the people behind its brewing notes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">{SITE_NAME}</Link>
          <nav>
            <Link href="/">Blog</Link>
            <Link href="/about/">About</Link>
            <Link href="/posts/brewing-guide/">Brewing guide</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>Roasted in small batches every Tuesday and Friday.</p>
        </footer>
      </body>
    </html>
  );
}
