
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
    default:
      "Ravindra Singh | Developer & Problem Solver",
    template: "%s | Ravindra Singh",
  },

  description:
    "Personal portfolio of Ravindra Singh, a Computer Science undergraduate at NSUT, exploring software engineering, artificial intelligence, data analytics and competitive programming.",

  keywords: [
    "Ravindra Singh",
    "Developer Portfolio",
    "NSUT",
    "Software Development",
    "Artificial Intelligence",
    "Data Science",
    "Competitive Programming",
  ],

  authors: [
    {
      name: "Ravindra Singh",
    },
  ],

  openGraph: {
    title:
      "Ravindra Singh | Developer & Problem Solver",
    description:
      "Explore my projects, technical skills and development journey.",
    type: "website",
    locale: "en_IN",
  },

  robots: {
    index: false,
    follow: false,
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
