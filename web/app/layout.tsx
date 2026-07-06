import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pravaha-studio.vercel.app"),

  title: {
    default: "Pravaha Studio",
    template: "%s | Pravaha Studio",
  },

  icons: {
    icon: "/branding/pravaha-icon.svg",
    shortcut: "/branding/pravaha-icon.svg",
    apple: "/branding/pravaha-icon.svg",
  },


  description:
    "Pravaha Studio is a personal engineering and AI platform by Sri Naga Vara Prasad Reddi, exploring CAE, artificial intelligence, lifelong learning, open knowledge, and AI for natural farming.",
  keywords: [
    "Pravaha Studio",
    "Sri Naga Vara Prasad Reddi",
    "CAE",
    "Crashworthiness",
    "Artificial Intelligence",
    "Machine Learning",
    "Engineering AI",
    "Surrogate Modelling",
    "OpenRadioss",
    "Natural Farming",
    "Knowledge River",
  ],
  authors: [{ name: "Sri Naga Vara Prasad Reddi" }],
  creator: "Sri Naga Vara Prasad Reddi",
  openGraph: {
    title: "Pravaha Studio",
    description:
      "Learn Deeply. Build Purposefully. Share Openly.",
    type: "website",
    locale: "en_US",
    siteName: "Pravaha Studio",
    images: [
      {
        url: "/images/branding/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pravaha Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pravaha Studio",
    description:
      "Learn Deeply. Build Purposefully. Share Openly.",
    images: ["/images/branding/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f5ef",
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
        <Navigation />

        <main className="flex-1 bg-[#f8f5ef] text-[#1f2933]">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}