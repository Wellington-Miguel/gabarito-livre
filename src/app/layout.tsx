import type { Metadata, Viewport } from "next";
import {
  Instrument_Sans,
  Red_Hat_Display,
  Source_Code_Pro,
} from "next/font/google";
import "./globals.css";
import { StudyProvider } from "@/providers/study-provider";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-redhat",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-source-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gabarito Livre — Plataforma Open Source de Estudo para Concursos",
  description:
    "Estude gratuitamente com 58.336 questões únicas, 1.499 cadernos de provas reais da FGV, simulados com cronômetro e análise de desempenho em tempo real.",
};

export const viewport: Viewport = {
  themeColor: "#061A40",
  width: "device-width",
  initialScale: 1,
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('gabarito_livre_theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${redHatDisplay.variable} ${sourceCodePro.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary/20 selection:text-light-on-surface">
        <StudyProvider>
          <div className="relative flex min-h-dvh flex-col pb-16 md:pb-0">
            <Navigation />
            <main className="flex-1 flex flex-col">{children}</main>
            <Footer />
          </div>
        </StudyProvider>
      </body>
    </html>
  );
}
