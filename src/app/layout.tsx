import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@ciq-dev/ciq-design-system/styles";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "RMM Auto Deck Creation",
  description:
    "AI-generated deck creation to combine presentations across retailers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="h-full overflow-hidden font-sans">{children}</body>
    </html>
  );
}
