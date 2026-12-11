import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// Two fonts: an elegant serif for headings, a clean sans for body text.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

// What Google, browser tabs and link previews show.
export const metadata: Metadata = {
  metadataBase: new URL("https://passiskin.com"),
  title: "Passi Skin | Your skincare, in steps",
  description:
    "Tell us the skincare you already own. Passi gives you the right AM and PM order, flags products that shouldn't be layered, and plans a weekly rotation so nothing goes to waste.",
  openGraph: {
    title: "Passi Skin | Your skincare, in steps",
    description:
      "Turn the products on your shelf into a routine that makes sense. Free hand-made routine plans for our first testers.",
    url: "https://passiskin.com",
    siteName: "Passi Skin",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} antialiased`}
    >
      <body className="font-sans">{children} <Analytics /> </body>
    </html>
  );
}
