import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "CodeFroces - Practice Coding Problems",
  description: "A platform to practice coding problems and improve your skills",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-lc-bg text-lc-text min-h-screen">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
