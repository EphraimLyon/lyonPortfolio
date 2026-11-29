import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ephraim Lyon | Full-Stack Engineer & Product Builder",
  description:
    "Portfolio of Ephraim Lyon — Frontend, Backend, DevOps, Product Management & Machine Learning specialist. Building scalable products from idea to production.",
  keywords: [
    "Full Stack Developer",
    "Frontend Engineer",
    "Backend Engineer",
    "DevOps",
    "Product Management",
    "Machine Learning",
    "Next.js",
    "React",
    "TypeScript",
  ],
  openGraph: {
    title: "Ephraim Lyon | Full-Stack Engineer & Product Builder",
    description:
      "Building exceptional digital products across the full stack — from pixel-perfect UIs to production ML systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
