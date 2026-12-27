import localFont from "next/font/local";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

/* Inter, the closest freely licensed match for mi.com's MiSans Latin. The file
   is in the repo rather than fetched by next/font/google: in development that
   left the page and the stylesheet with different generated names for the font,
   and the whole site fell back to Times. */
const sans = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-sans",
});

export const metadata = {
  title: {
    default: "BNAB Ghana Ltd — Roads, buildings and markets in Ghana",
    template: "%s — BNAB Ghana Ltd",
  },
  description:
    "BNAB Ghana Ltd builds and maintains roads, buildings and markets, and provides IT and telecom services, port labour, training and project management. Based in Accra since 2008.",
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
