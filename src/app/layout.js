import { Poppins, Geist_Mono } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import Navbar from "@/commons/navbar";
import Footer from "@/commons/footer";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import "./globals.css";

config.autoAddCss = false;

const sans = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Pranav Malap — Developer",
  description:
    "Portfolio of Pranav Malap, a developer based in Germany & Europe, pursuing an M.Sc. in Web Engineering",
  // The site has its own DE | EN toggle. Browser auto-translate (e.g. Chrome
  // offering to translate the German page) rewrites the HTML before React
  // hydrates and causes hydration errors, so opt out of it.
  other: { google: "notranslate" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de" translate="no" className={`${sans.variable} ${mono.variable} notranslate`}>
      <body id="top" className="flex min-h-screen flex-col">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
