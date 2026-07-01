import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SpicyChilly Wholesale - Premium Dry Red Chilli Exporters",
  description: "Buy high-quality dried red chillies online. Sourced directly from farms, featuring Guntur Sannam, Byadgi, Kashmiri, and premium Teja red chillies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col bg-zinc-950 text-zinc-100 selection:bg-red-500 selection:text-white`}>
        <ToastProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-grow flex flex-col">
              {children}
            </main>
            <Footer />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}

