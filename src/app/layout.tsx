import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Simulador de Impressão 3D Multimateriais",
  description: "Sistema de simulação avançado para impressão 3D com múltiplos materiais: aço, alumínio, vidro, bronze, cobre e resinas. Monitoramento térmico em tempo real e visualização interativa.",
  keywords: "impressão 3D, multimateriais, simulação, aço, vidro, alumínio, bronze, cobre, manufatura",
  authors: [{ name: "Julio" }],
  creator: "Julio",
  publisher: "Abundance Thermal",
  robots: "index, follow",
  openGraph: {
    title: "🔥 Simulador de Impressão 3D Multimateriais",
    description: "Explore o futuro da manufatura com nossa simulação interativa de impressão 3D multimateriais",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Simulador de Impressão 3D Multimateriais",
    description: "Sistema de simulação avançado com monitoramento térmico em tempo real",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
