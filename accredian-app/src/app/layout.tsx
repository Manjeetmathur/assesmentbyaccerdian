import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Accredian Enterprise - Next-Gen Expertise For Your Enterprise",
  description:
    "Accredian Enterprise empowers global organizations to cultivate high-performance teams through expert learning pathways, Gen-AI mastery, product management, and leadership development.",
  keywords: [
    "Accredian Enterprise",
    "Corporate Upskilling",
    "Gen-AI Training",
    "Enterprise Learning",
    "Product Management",
    "CAT Framework",
    "Leadership Upskilling",
  ],
  authors: [{ name: "Accredian" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
