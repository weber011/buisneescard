import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Dr. Shilpa Gupta | Gupta child n dental clinic",
  description: "Digital business card for Dr. Shilpa Gupta at Gupta child n dental clinic. Book appointments easily via WhatsApp.",
  openGraph: {
    title: "Dr. Shilpa Gupta | Gupta child n dental clinic",
    description: "Digital business card and appointment booking for Dr. Shilpa Gupta.",
    url: "https://drshilpagupta.example.com",
    siteName: "Gupta child n dental clinic",
    locale: "en_IN",
    type: "website",
  },
  themeColor: "#ec4899",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-pink-50 text-fuchsia-900">
        {children}
      </body>
    </html>
  );
}
