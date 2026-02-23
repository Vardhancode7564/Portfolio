import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "A. Karri | Fullstack Developer",
  description: "Portfolio of a creative Fullstack Developer specializing in high-performance web solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased`}>
        <div className="fixed inset-0 -z-10 bg-background" />
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sapphire/10 via-transparent to-transparent" />
        <main className="relative min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
