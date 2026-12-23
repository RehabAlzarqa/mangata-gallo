import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mangata & Gallo | Fine Jewelry",
  description:
    "Explore the Orchid collection of gold, pearl and morganite jewelry.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
