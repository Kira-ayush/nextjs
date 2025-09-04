import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ayush | Portfolio",
  description: "Next.js + TS + Tailwind portfolio",
  metadataBase: new URL("https://your-domain.com"), // change after deploy
  openGraph: { title: "Ayush | Portfolio", description: "Built with Next.js" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-dvh bg-gray-50 text-gray-900`}>
        <Navbar />
        <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
