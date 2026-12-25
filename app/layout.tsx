import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { CtaBand } from "@/components/site/cta-band";
import { Providers } from "@/components/providers";
import { ThemeInit } from "@/components/theme-init";
import { OrganizationJsonLd, LocalBusinessJsonLd } from "@/lib/seo/json-ld";
import { PAGE_META } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const [defaultTitle, defaultDesc] = PAGE_META.home;

export const metadata: Metadata = {
  metadataBase: new URL("https://timelydelivery.africa"),
  ...buildPageMetadata(defaultTitle, defaultDesc, "/"),
  title: {
    default: defaultTitle,
    template: "%s",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <ThemeInit />
        <OrganizationJsonLd />
        <LocalBusinessJsonLd />
        <Providers>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <CtaBand />
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}