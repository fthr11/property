import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arkhana Realty | Minimalist Property Development",
  description: "Your dream home, just a step away. From concept to completion, we deliver premium property developments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased selection:bg-black selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
