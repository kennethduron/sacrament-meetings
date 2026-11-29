import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sacrament-meetings-ten-livid.vercel.app"),
  title: {
    default: "Sacrament Meeting Planner",
    template: "%s | Sacrament Meeting Planner",
  },
  description:
    "Browse and print fictional sample sacrament meeting programs for the Example Ward coursework demonstration.",
  openGraph: {
    type: "website",
    siteName: "Sacrament Meeting Planner",
    title: "Sacrament Meeting Planner",
    description:
      "Browse and print fictional sample sacrament meeting programs for the Example Ward.",
    images: [
      {
        url: "/meeting-illustration.svg",
        width: 1200,
        height: 820,
        alt: "An illustration of a quiet chapel beneath a morning sky",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
