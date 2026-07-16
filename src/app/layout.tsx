import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { PageTransition } from "@/components/PageTransition";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dalin Alkuwatli — Front-End Developer",
  description:
    "Front-End Developer specializing in React.js, Next.js, and TypeScript. Building modern, responsive, and high-performance web applications with pixel-perfect UI.",
  keywords: [
    "Front-End Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Web Developer",
    "Dalin Alkuwatli",
    "Portfolio",
  ],
  authors: [{ name: "Dalin Alkuwatli" }],
  creator: "Dalin Alkuwatli",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Dalin Alkuwatli — Front-End Developer",
    description:
      "Front-End Developer specializing in React.js, Next.js, and TypeScript.",
    siteName: "Dalin Alkuwatli Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dalin Alkuwatli — Front-End Developer",
    description:
      "Front-End Developer specializing in React.js, Next.js, and TypeScript.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-white dark:bg-[#0a0a0a] text-gray-900 dark:text-gray-100 antialiased font-inter transition-colors duration-300">
        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <PageTransition>
            <main>{children}</main>
          </PageTransition>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
