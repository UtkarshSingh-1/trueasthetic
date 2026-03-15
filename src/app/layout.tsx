import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { clinicInfo } from "@/lib/site-data";
import { AssistantShell } from "@/components/sections/assistant-shell";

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
  title: `${clinicInfo.name} | Skin, Hair, and Laser Clinic`,
  description:
    "Skin Solutions provides skin, hair, laser, facial, and stretch mark consultations in Swaroop Nagar, Kanpur.",
  keywords: [
    "Skin Solutions",
    "skin clinic kanpur",
    "laser hair reduction",
    "facial",
    "stretch mark treatment",
    "skin consultation",
  ],
  authors: [{ name: clinicInfo.name }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: `${clinicInfo.name} | Skin, Hair, and Laser Clinic`,
    description: clinicInfo.heroTagline,
    url: "https://skinsolutions.example",
    siteName: clinicInfo.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${clinicInfo.name} | Skin, Hair, and Laser Clinic`,
    description: clinicInfo.heroTagline,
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
        <AssistantShell>
          {children}
          <Toaster />
        </AssistantShell>
      </body>
    </html>
  );
}
