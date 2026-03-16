import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SidebarNav } from "@/components/sidebar-nav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Crypto Trader - Trading System",
  description: "AI-powered 5-module crypto trading system based on Axel Bitblaze's framework",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <SidebarNav />
        <main className="ml-56 min-h-screen">
          <div className="max-w-4xl mx-auto px-6 py-8">{children}</div>
        </main>
      </body>
    </html>
  );
}
