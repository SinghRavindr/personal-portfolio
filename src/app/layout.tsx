
import type { Metadata } from "next";
import Providers from "@/components/layout/Providers";

import "./globals.css";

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
    <html lang="en" className="dark">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
