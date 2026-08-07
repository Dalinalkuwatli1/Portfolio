import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { PageTransition } from "@/components/PageTransition";
import { Footer } from "@/components/Footer";
import { PageLoader } from "@/components/PageLoader";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { CommandPalette } from "@/components/CommandPalette";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dalin Alkuwatli — Front-End Engineer | React & Next.js Developer",
  description:
    "Front-End Engineer specializing in React.js, Next.js, and TypeScript. Open to Front-End Developer opportunities. Building modern, scalable, and production-ready web applications.",
  keywords: [
    "Front-End Developer",
    "Front-End Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Web Developer",
    "JavaScript Developer",
    "UI Developer",
    "Dalin Alkuwatli",
    "Portfolio",
    "Open to Work",
    "Hire React Developer",
  ],
  authors: [{ name: "Dalin Alkuwatli" }],
  creator: "Dalin Alkuwatli",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Dalin Alkuwatli — Front-End Engineer | React & Next.js Developer",
    description:
      "Front-End Engineer specializing in React.js, Next.js, and TypeScript. Open to new opportunities.",
    siteName: "Dalin Alkuwatli Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dalin Alkuwatli — Front-End Engineer | React & Next.js Developer",
    description:
      "Front-End Engineer specializing in React.js, Next.js, and TypeScript.",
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Dalin Alkuwatli",
              jobTitle: "Front-End Engineer",
              url: "https://dalin.vercel.app",
              sameAs: [
                "https://github.com/Dalinalkuwatli1",
                "https://www.linkedin.com/in/dalin-alkuwatli-5bbb2526a"
              ]
            })
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <div className="min-h-screen bg-white dark:bg-[#0a0a0a] text-gray-900 dark:text-gray-100 antialiased font-inter transition-colors duration-300">
            <PageLoader />
            <CursorSpotlight />
            <CommandPalette />
            <ScrollProgress />
            <Navbar />
            <PageTransition>
              <main>{children}</main>
            </PageTransition>
            <Footer />
            <BackToTop />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
