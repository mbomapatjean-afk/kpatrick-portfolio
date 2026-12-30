import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const description =
  "Portfolio of Kouadio Patrick Konan, Full-Stack Web and Application Developer based in Abidjan, Côte d'Ivoire.";

export const metadata: Metadata = {
  title: "K. Patrick Konan — Full-Stack Web & Application Developer",
  description,
  applicationName: "K. Patrick Konan Portfolio",
  authors: [{ name: "Kouadio Patrick Konan" }],
  creator: "Kouadio Patrick Konan",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "K. Patrick Konan — Portfolio",
    description,
    siteName: "K. Patrick Konan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "K. Patrick Konan — Portfolio",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
