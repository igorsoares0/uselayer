import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LEGAL } from "@/lib/legal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(LEGAL.siteUrl),
  title: {
    default: `${LEGAL.appName} — collages that look designed`,
    template: `%s · ${LEGAL.appName}`,
  },
  description:
    "A collage maker for Android built on real templates: pick a layout, drop in your photos, export in seconds. Your photos never leave your phone.",
  openGraph: {
    type: "website",
    siteName: LEGAL.appName,
    url: LEGAL.siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
