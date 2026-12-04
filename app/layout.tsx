import type { Metadata } from "next";
import "./globals.css";
import { Playfair_Display, Poppins, Noto_Sans_Kannada } from "next/font/google";
import Header from "./components/Navigation";
import { Analytics } from "@vercel/analytics/next";
import SmoothScroll from "./components/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress";

const display = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// Used for the Kannada greeting on the welcome screen.
const kannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["400", "500"],
  variable: "--font-kannada",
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
      <body className={`${display.variable} ${body.variable} ${kannada.variable} antialiased`}>
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
