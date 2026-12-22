import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ALI — Beyond the Screen",
  description:
    "Explore the digital universe of Ali — Full-Stack Software Engineer, AI Integrator, and CS Educator.",
  applicationName: "ALI — Beyond the Screen",
  metadataBase: new URL("https://ali-3d-profile.vercel.app"),
  openGraph: {
    title: "ALI — Beyond the Screen",
    description: "A personal digital universe by Syed Muhammad Ali Naqvi.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ALI — Beyond the Screen",
    description: "A personal digital universe by Syed Muhammad Ali Naqvi.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050914",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}