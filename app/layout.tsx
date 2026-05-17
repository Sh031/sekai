import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SEKAI — 国際ニュースを、ポジとネガの両眼で",
  description:
    "SEKAIは国際ニュースをピックアップし、同じトピックに対するポジティブな視点とネガティブな視点の記事を並べて比較できる、日本語のニュースキュレーションメディアです。",
  openGraph: {
    title: "SEKAI — 国際ニュースを、ポジとネガの両眼で",
    description:
      "同じニュースを二つの視点で見る、日本語の国際ニュース・キュレーションメディア。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
