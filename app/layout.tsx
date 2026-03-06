import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dr. Maya Reynolds | Clinical Psychologist Santa Monica",
  description:
    "Licensed Clinical Psychologist in Santa Monica, CA — offering in-person therapy for anxiety, depression, and relationship concerns.",
  authors: [{ name: "Dr. Maya Reynolds" }],
  openGraph: {
    title: "Dr. Maya Reynolds | Clinical Psychologist Santa Monica",
    description:
      "Licensed Clinical Psychologist in Santa Monica, CA — offering in-person therapy for anxiety, depression, and relationship concerns.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Maya Reynolds | Clinical Psychologist Santa Monica",
    description:
      "Licensed Clinical Psychologist in Santa Monica, CA — offering in-person therapy for anxiety, depression, and relationship concerns.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body bg-background text-foreground antialiased overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-medium focus:outline-2 focus:outline-ring"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
