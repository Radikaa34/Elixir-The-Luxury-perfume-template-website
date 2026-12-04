import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const serif = localFont({
  variable: "--font-cormorant",
  src: [
    { path: "../fonts/cormorant-garamond-latin-300-normal.woff2", weight: "300" },
    { path: "../fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/cormorant-garamond-latin-300-italic.woff2", weight: "300", style: "italic" },
  ],
});

const sans = localFont({
  variable: "--font-jost",
  src: "../fonts/jost-latin-wght-normal.woff2",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "ÉLIXIR — A scent that stays after you leave",
  description:
    "ÉLIXIR is a luxury perfume house of sophisticated, mysterious and unforgettable fragrances: Noir, Rouge, Amber, Oud, Iris and Pluie.",
};

export const viewport: Viewport = { themeColor: "#090707" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="overflow-x-clip bg-ink font-sans font-light text-ivory antialiased selection:bg-gold selection:text-ink">
        {children}
      </body>
    </html>
  );
}
