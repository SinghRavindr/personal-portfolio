
import type { Metadata } from "next";

import {
  Inter,
  Playfair_Display,
  JetBrains_Mono,
} from "next/font/google";

import Providers from "@/components/layout/Providers";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ravindra Singh | Software Developer",
    template: "%s | Ravindra Singh",
  },

  description:
    "Ravindra Singh — Computer Science undergraduate at NSUT, software developer and problem solver exploring full-stack development, artificial intelligence and data science.",

  keywords: [
    "Ravindra Singh",
    "NSUT",
    "Software Developer",
    "Computer Science",
    "Full Stack Developer",
    "Artificial Intelligence",
    "Data Science",
    "Competitive Programming",
    "Portfolio",
  ],

  authors: [
    {
      name: "Ravindra Singh",
    },
  ],

  creator: "Ravindra Singh",

  robots: {
    index: false,
    follow: false,
  },

  openGraph: {
    title: "Ravindra Singh | Portfolio",
    description:
      "Software Developer, Problem Solver and Computer Science undergraduate at NSUT.",
    siteName: "Ravindra Singh Portfolio",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ravindra Singh | Portfolio",
    description:
      "Explore my projects, technical skills and achievements.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${jetbrains.variable} dark`}
    >
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
