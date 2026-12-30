import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syed Muhammad Ali Naqvi | Beyond the Screen",
  description:
    "The interactive digital profile of Syed Muhammad Ali Naqvi — a Full-Stack Software Engineer focused on AI integration and a Computer Science Educator.",
  applicationName: "Syed Muhammad Ali Naqvi — Beyond the Screen",
  metadataBase: new URL("https://ali-3d-profile.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "https://ali-3d-profile.vercel.app",
    title: "Syed Muhammad Ali Naqvi | Beyond the Screen",
    description:
      "Explore the work, professional journey, and ideas of Syed Muhammad Ali Naqvi — software engineering, AI integration, and education.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Muhammad Ali Naqvi | Beyond the Screen",
    description:
      "A professional digital profile exploring software engineering, AI integration, education, and selected projects.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050914",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        {children}
        <noscript>
          <style>
            {`.motion-reveal{opacity:1!important;transform:none!important}.hero-copy>*{animation:none!important;opacity:1!important;transform:none!important}`}
          </style>
        </noscript>
      </body>
    </html>
  );
}
