import { Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

/* mi.com runs MiSans Latin, a neo-grotesque: tall x-height, open apertures,
   even rhythm. Without a webfont we fell back to Segoe UI on Windows — a
   humanist face with a calligraphic 'a' and a curved-tail 'g', which reads
   nothing like the reference at identical sizes.

   Inter is the closest freely licensed stand-in and is self-hosted by
   next/font, so there's no external request and no layout shift. To try a
   different face, swap the import — Hanken Grotesk and Onest are both rounder
   and slightly closer to MiSans's warmth; nothing else needs to change. */
const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata = {
  title: {
    default: "BNAB Ghana Ltd — Technology & Construction",
    template: "%s — BNAB Ghana Ltd",
  },
  description:
    "Founded in 2008, BNAB Ghana Ltd is a wholly Ghanaian-owned technology and construction firm based in Accra.",
};

/* Nav and Footer live here so every route carries them. */
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
