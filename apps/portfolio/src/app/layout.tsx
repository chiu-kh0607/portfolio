import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chiu Kwok Ho | Software Engineer",
  description:
    "C#での開発経験を基盤に、AIとクラウドへ挑戦するソフトウェアエンジニアのポートフォリオ。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
