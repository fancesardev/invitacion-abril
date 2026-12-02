import type { Metadata } from "next";
import { Cormorant_Garamond, Dancing_Script, Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Mis 15 Años · Abril Coronel · Invitación",
  description:
    "¡Te invito a celebrar mis 15 años! Una noche mágica al estilo Rapunzel. Confirmá tu asistencia.",
  keywords: ["15 años", "quinceañera", "Abril Coronel", "invitación", "Rapunzel"],
  authors: [{ name: "Abril Coronel" }],
  openGraph: {
    title: "Mis 15 Años · Abril Coronel",
    description: "Una noche mágica para celebrar mis 15 años",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${dancing.variable} ${montserrat.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
