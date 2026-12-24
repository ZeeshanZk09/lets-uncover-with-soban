import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Lets Uncover — Learn Digital Skills & Freelancing",
  description:
    "Practical digital-skills education for freelancing, digital marketing, design, and online earning.",
  openGraph: {
    siteName: "Lets Uncover",
    title: "Lets Uncover — Learn Digital Skills & Freelancing",
    description:
      "Practical digital-skills education for freelancing, digital marketing, design, and online earning.",
    type: "website",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
