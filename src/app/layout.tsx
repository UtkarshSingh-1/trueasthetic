import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TRUE Aesthetic | Refined. Natural. You.",
  description: "Premium luxury aesthetic clinic specializing in Botox, fillers, skin rejuvenation, and anti-aging treatments. Experience natural beauty enhancement with expert medical care.",
  keywords: ["aesthetic clinic", "Botox", "dermal fillers", "lip enhancement", "skin rejuvenation", "PRP", "anti-aging", "luxury clinic"],
  authors: [{ name: "TRUE Aesthetic" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "TRUE Aesthetic | Refined. Natural. You.",
    description: "Premium luxury aesthetic clinic for natural beauty enhancement",
    url: "https://trueaesthetic.com",
    siteName: "TRUE Aesthetic",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TRUE Aesthetic | Refined. Natural. You.",
    description: "Premium luxury aesthetic clinic for natural beauty enhancement",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
