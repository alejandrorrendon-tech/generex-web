import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GenerEx — Energía automática para tu casa y negocio",
  description:
    "Generadores Generac, Enerwell, Genmann, Comcast y Merex. Estudio de carga, instalación y mantenimiento por técnicos certificados. Catálogo 2026.",
  metadataBase: new URL("https://generex.local"),
  openGraph: {
    title: "GenerEx — Energía automática",
    description:
      "Generadores residenciales y comerciales con instalación profesional. Catálogo 2026.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
