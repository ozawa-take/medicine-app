import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Nav from "@/components/layout/Nav";

export const metadata: Metadata = {
  title: "薬・通院管理アプリ",
  description: "家族の薬・通院管理をサポートするWebアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <Header />
        <Nav />
        {children}
      </body>
    </html>
  );
}