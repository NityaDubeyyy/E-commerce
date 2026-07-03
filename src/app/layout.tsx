import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-geist-sans", // Mapping Instrument Sans to the existing variable for uniform integration
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RisePiks",
  description: "RisePiks platform landing page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable}`}>
        {children}
      </body>
    </html>
  );
}
