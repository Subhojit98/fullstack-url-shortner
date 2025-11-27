import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import ReactQueryProvider from "./provider/ReactQueryProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shortyfy - Advanced URL Shortener",
  description: "Shortyfy helps you shorten URLs with advanced analytics, secure user authentication, and customizable features. Track clicks, manage short links, and enhance your link sharing experience.",
  keywords: [
    "URL shortener",
    "Link shortener",
    "Shortyfy",
    "URL analytics",
    "Short links",
    "Custom short URL",
    "Secure URL shortener",
    "Link management",
    "Track link clicks",
    "URL redirect",
    "personalized short links"
  ],
  openGraph: {
    title: "Shortyfy - URL Shortener",
    description: "Shortyfy is an advanced URL shortener that offers analytics, user authentication, and more. Share links smarter and monitor performance easily.",
    url: "https://fullstack-url-shortner.vercel.app/",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/dw0oxkg7k/image/upload/v1764237744/Screenshot_from_2025-11-27_15-29-51_xaqf1q.png",
        width: 1200,
        height: 630,
        alt: "Shortyfy - Advanced URL Shortener",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shortyfy - Advanced URL Shortener",
    description: "Shortyfy lets you shorten, manage, and track your URLs with ease.",
    images: ["https://res.cloudinary.com/dw0oxkg7k/image/upload/v1764237744/Screenshot_from_2025-11-27_15-29-51_xaqf1q.png"],
    site: "@ShortyfyApp",
  },
  metadataBase: new URL('https://fullstack-url-shortner.vercel.app/')
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReactQueryProvider>
          {children}
        </ReactQueryProvider>
        <Toaster
          position="top-center"
          richColors
          closeButton
        />

      </body>
    </html>
  );
}
