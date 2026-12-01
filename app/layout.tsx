import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { description } from "@/lib/content";
import { siteUrl } from "@/lib/site";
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
  metadataBase: new URL(siteUrl()),
  title: "Jaymin Patel — Full-Stack Builder & AI Specialist",
  description,
  authors: [{ name: "Jaymin Patel", url: "https://github.com/jaymin7359" }],
  creator: "Jaymin Patel",
  openGraph: {
    title: "Jaymin Patel — Full-Stack Builder & AI Specialist",
    description,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaymin Patel — Full-Stack Builder & AI Specialist",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#e6e6ea",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
