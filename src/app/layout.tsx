import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AccessibilityProvider } from "@/components/accessibility";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: "Baithaka Ghar PMS",
    template: "%s | Baithaka Ghar PMS"
  },
  description: "Property Management System for Baithaka Ghar Hotels - Complete hotel operations management",
  keywords: ["PMS", "Hotel Management", "Property Management", "Baithaka Ghar", "Hotel Software"],
  authors: [{ name: "Baithaka Ghar" }],
  creator: "Baithaka Ghar",
  publisher: "Baithaka Ghar",
  robots: {
    index: false, // PMS should not be indexed
    follow: false,
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <AccessibilityProvider>
          {children}
          <Toaster />
        </AccessibilityProvider>
      </body>
    </html>
  );
}
