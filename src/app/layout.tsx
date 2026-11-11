import type { Metadata } from "next";
import { Antonio, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CursorDot, ThemeToggle, themeScript } from "@/components/home/SiteChrome";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const antonio = Antonio({
  variable: "--font-antonio",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const siteTitle = "Software Engineer | React, TypeScript, Next.js, Supabase | AI Integrations (MCP)";
const siteDescription =
  "Bilal Ashraf, software engineer. I build and run production web platforms, and connect AI (Claude, MCP) to real business data.";

export const metadata: Metadata = {
  metadataBase: new URL("https://bilalashraf.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Bilal Ashraf",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${antonio.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
        <ThemeToggle />
        <CursorDot />
      </body>
    </html>
  );
}
