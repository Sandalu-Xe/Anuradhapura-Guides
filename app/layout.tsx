import type { Metadata } from "next";
import { imageAsset } from "./_components/site-image";
import { ScrollReveal } from "./_components/scroll-reveal";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";
import "./globals.css";

const icon = imageAsset("/anuradhapura-guide-mark.png")?.variants[0].url ?? "/favicon.svg";

export function generateMetadata(): Metadata {
  // Use deployment configuration, never visitor-controlled host headers.
  const base = new URL(process.env.SITE_URL ?? "https://anuradhapuraguide.com");
  if (!["https:", "http:"].includes(base.protocol) || base.username || base.password) {
    throw new Error("SITE_URL must be an HTTP(S) URL without credentials.");
  }
  const title = "Anuradhapura Guidance | Private Heritage Tours in Sri Lanka";
  const description =
    "Private, English-speaking journeys through Anuradhapura's sacred city, Mihintale, and Wilpattu National Park.";

  return {
    metadataBase: base,
    title: { default: title, template: "%s | Anuradhapura Guidance" },
    description,
    icons: {
      icon,
      apple: icon,
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "/og.png",
          width: 1536,
          height: 909,
          alt: "Anuradhapura Guidance — Private Heritage Journeys",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ScrollReveal />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
