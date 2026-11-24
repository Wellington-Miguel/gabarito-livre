import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StudyProvider } from "@/providers/study-provider";
import { Navigation } from "@/components/layout/Navigation";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gabarito Livre — Plataforma Open Source de Estudo para Concursos",
  description:
    "Estude gratuitamente com 58.336 questões únicas, 1.499 cadernos de provas reais da FGV, simulados com cronômetro e análise de desempenho em tempo real.",
};

export const viewport: Viewport = {
  themeColor: "#020202",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} dark`}>
      <body className="min-h-dvh bg-[#011025] text-white antialiased selection:bg-[#0086FF]/35 selection:text-white">
        <StudyProvider>
          <div className="relative flex min-h-dvh flex-col pb-20 md:pb-0">
            <Navigation />
            <main className="flex-1">{children}</main>
          </div>
        </StudyProvider>
      </body>
    </html>
  );
}
