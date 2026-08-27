import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Engineering Notes", template: "%s | Engineering Notes" },
  description: "開発で学んだことを記録する小さなブログ。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja"><body>
      <header className="site-header"><Link className="site-name" href="/">Engineering Notes</Link><span>Ideas, code, and learning.</span></header>
      <main>{children}</main><footer>© 2026 Engineering Notes</footer>
    </body></html>
  );
}
