import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Sandbox", description: "小さなアイデアとインタラクションの実験場。" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}
