import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "九峰茶业 — 匠心制茶·自然好味 | Jiufeng Tea",
  description:
    "深圳市九峰茶业有限公司，专注优质中国茶叶批发与出口。Shenzhen Jiufeng Tea Co., Ltd. Premium Chinese tea wholesale and export.",
  keywords:
    "茶叶,中国茶,批发茶叶,茶叶供应商,tea,Chinese tea,wholesale tea,tea supplier,Jiufeng Tea,九峰茶业",
  openGraph: {
    title: "九峰茶业 — 匠心制茶·自然好味",
    description: "专注优质中国茶叶批发与出口",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
