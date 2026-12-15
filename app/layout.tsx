import BackToTopButton from "./components/BackToTopButton";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mark A. Singh",
  url: "https://www.markasingh.com",
  sameAs: [
    "https://www.linkedin.com/in/markasingh",
    "https://github.com/masingh882",
    "https://www.gallivantingtravel.com",
    "https://www.mrscleaninc.com",
  ],
  jobTitle: [
    "Senior Solutions Engineer",
    "Customer Technology Advisor",
    "Technical Leadership Professional",
  ],
  knowsAbout: [
    "Solutions Engineering",
    "Technical Leadership",
    "Support Engineering Leadership",
    "Applied AI Engineering",
    "Platform Architecture",
    "Organizational Intelligence",
    "Customer Success",
    "Technology Adoption",
    "Cybersecurity",
    "Zero Trust",
    "SASE",
    "Observability",
    "AI-Assisted Workflows",
    "Guided Intelligence",
    "Digital Professional Identity",
  ],
};

const siteTitle =
  "Mark A. Singh | Enterprise Technology, Technical Leadership & Applied AI";
const siteDescription =
  "Mark A. Singh brings senior solutions engineering and support engineering leadership experience in enterprise software and cybersecurity to applied AI engineering, platform architecture, and organizational intelligence.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.markasingh.com"),

  title: {
    default: siteTitle,
    template: "%s | Mark A. Singh",
  },

  description: siteDescription,

  applicationName: "Mark A. Singh",
  authors: [{ name: "Mark A. Singh" }],
  creator: "Mark A. Singh",
  publisher: "Mark A. Singh",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://www.markasingh.com",
    siteName: "Mark A. Singh",
    type: "website",
    images: [
      {
        url: "/images/og/markasingh-og.jpg",
        width: 1200,
        height: 630,
        alt: "Mark A. Singh | Helping Organizations Navigate Technology Change",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/og/markasingh-og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        {children}
        <BackToTopButton />
        <Analytics />
      </body>
    </html>
  );
}