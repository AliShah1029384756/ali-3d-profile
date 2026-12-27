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

const siteUrl = "https://ali-3d-profile.vercel.app";
const siteTitle = "Syed Muhammad Ali Naqvi | Beyond the Screen";
const siteDescription =
  "Explore the work and journey of Syed Muhammad Ali Naqvi — Full-Stack Software Engineer focused on healthcare and EdTech, AI integration, and Computer Science education.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "Syed Muhammad Ali Naqvi — Beyond the Screen",
  creator: "Syed Muhammad Ali Naqvi",
  publisher: "Syed Muhammad Ali Naqvi",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Beyond the Screen",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Syed Muhammad Ali Naqvi — Beyond the Screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Syed Muhammad Ali Naqvi",
  url: siteUrl,
  jobTitle: "Full-Stack Software Engineer and Computer Science Educator",
  description: siteDescription,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "FAST National University of Computer and Emerging Sciences",
  },
  sameAs: [
    "https://github.com/AliShah1029384756",
    "https://www.linkedin.com/in/syed-muhammad-ali-naqvi-1a9576331/",
  ],
  knowsAbout: [
    "Full-stack software development",
    "Artificial intelligence integration",
    "Computer vision",
    "Healthcare technology",
    "Education technology",
    "AI orchestration",
    "Interactive 3D web development",
    "Computer science education",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
