import Head from "next/head";
import localFont from "next/font/local";

import Cursor from "@/components/UI/Cursor";
import WhatsAppButton from "@/components/UI/WhatsAppButton";
import "@/styles/fallback-fonts.css";
import "@/styles/globals.css";

const general = localFont({
  src: "../assets/fonts/general-sans.woff2",
  weight: "200 700",
  variable: "--font-general",
  adjustFontFallback: false,
  fallback: ["general-arial", "general-roboto"],
});
const grotesk = localFont({
  src: "../assets/fonts/cabinet-grotesk.woff2",
  weight: "100 900",
  variable: "--font-grotesk",
  adjustFontFallback: false,
  fallback: ["grotesk-arial", "grotesk-roboto"],
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${general.variable} ${grotesk.variable}`}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Component {...pageProps} />
      <WhatsAppButton />
      <Cursor />
    </div>
  );
}
