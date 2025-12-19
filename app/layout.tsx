import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zora - Online Shopping for Electronics, Fashion, Home & More",
  description: "Shop millions of quality products at unbeatable prices. Electronics, fashion, home goods, and more with worldwide shipping.",
  keywords: ["online shopping", "electronics", "fashion", "home goods", "global marketplace", "discounts"],
  authors: [{ name: "Zora" }],
  icons: {
    icon: "/favicon.ico", // Changed from external CDN
  },
  openGraph: {
    title: "Zora - Global Online Marketplace",
    description: "Shop millions of quality products at unbeatable prices with worldwide shipping.",
    //url: "https://aliexpress-clone.com",
    siteName: "Official Zora",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Official Zora - Global Online Marketplace",
    description: "Shop millions of quality products at unbeatable prices.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer/>
        <Toaster/>
      </body>
    </html>
  );
}