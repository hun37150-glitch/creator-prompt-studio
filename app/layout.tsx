import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Creator Prompt Studio | Free AI Prompt Generator for Creators",
    template: "%s | Creator Prompt Studio"
  },
  description: siteConfig.description,
  openGraph: {
    title: "Creator Prompt Studio",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: "/creator-workspace.svg", width: 900, height: 640 }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Creator Prompt Studio",
    description: siteConfig.description,
    images: ["/creator-workspace.svg"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
