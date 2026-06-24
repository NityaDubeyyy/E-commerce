import type { Metadata } from "next";
import { Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-geist-sans", // Mapping Syne to the existing variable for uniform integration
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
      <body className={`${syne.variable}`}>
        {children}
      </body>
    </html>
  );
}
