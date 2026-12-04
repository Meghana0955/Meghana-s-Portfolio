import type { Metadata } from "next";
import "./globals.css";
import { Fraunces, DM_Sans } from "next/font/google";
import Header from "./components/Navigation";
import { Analytics } from "@vercel/analytics/next";
import SmoothScroll from "./components/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meghana N — Data Science & AI Portfolio",
  description:
    "Final-year B.Tech Computer Science (Data Science) student at Dayananda Sagar University, Bengaluru — building with Python, SQL, machine learning, deep learning and RAG.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} antialiased`}>
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
