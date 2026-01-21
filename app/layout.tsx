import type { Metadata } from "next";
import "./globals.css";
import { satoshi } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Simplilearn Dallas Round Table",
  description: "Executive Roundtable",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${satoshi.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
