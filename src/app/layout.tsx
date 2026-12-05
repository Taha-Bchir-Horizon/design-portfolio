import type { Metadata } from "next";
import { Antonio, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeTogglePill } from "@/components/ThemeTogglePill";
import { WhiteNoiseOverlay } from "@/components/WhiteNoiseOverlay";
import { siteConfig } from "@/data/portfolio";

const antonio = Antonio({
  variable: "--font-antonio",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

export const metadata: Metadata = {
  title: `${siteConfig.brandName} — ${siteConfig.fullName} | Digital Designer`,
  description: siteConfig.heroSubtitle,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${antonio.variable} ${inter.variable} dark h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="relative flex min-h-full flex-col"
      >
        <WhiteNoiseOverlay />

        <ThemeProvider>
          <LenisProvider>
            <CustomCursor />
            <Navbar />
            <main className="relative z-10 flex-1">{children}</main>
            <Footer />
            <ThemeTogglePill />
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
