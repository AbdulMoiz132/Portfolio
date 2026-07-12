import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { KeyboardNav } from "@/components/ui/KeyboardNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Abdul Moiz — Software Engineer & AI/ML Developer",
  description:
    "Portfolio of Abdul Moiz, a Computer Science undergraduate at NUST building full-stack web apps, AI-powered tools, and intelligent automation systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <KeyboardNav />
        {children}
      </body>
    </html>
  );
}
