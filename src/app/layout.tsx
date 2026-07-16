import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import Script from "next/script";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE, absoluteUrl } from "@/lib/seo";
import { AuthProvider } from "@/components/AuthContext";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-geist-sans", // Mapping Instrument Sans to the existing variable for uniform integration
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RisePiks | AI Model Photoshoots & E-Commerce Product Photography",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Generate studio-quality fashion and e-commerce product photos with AI. Create model photoshoots, swap backdrops, remove backgrounds, and produce marketing visuals in seconds.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "RisePiks | AI Model Photoshoots & E-Commerce Product Photography",
    description:
      "Generate studio-quality fashion and e-commerce product photos with AI. Create model photoshoots, swap backdrops, remove backgrounds, and produce marketing visuals in seconds.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [{ url: absoluteUrl(DEFAULT_OG_IMAGE) }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RisePiks | AI Model Photoshoots & E-Commerce Product Photography",
    description:
      "Generate studio-quality fashion and e-commerce product photos with AI. Create model photoshoots, swap backdrops, remove backgrounds, and produce marketing visuals in seconds.",
    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-NGCZDZ67BC"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-NGCZDZ67BC');
          `}
        </Script>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
      </head>
      <body className={`${instrumentSans.variable}`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
