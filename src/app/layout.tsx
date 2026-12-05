import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StudyProvider } from "@/providers/study-provider";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";

const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Red+Hat+Display:wght@600;700&family=Source+Code+Pro:wght@500;600&display=swap";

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
      style={
        {
          "--font-instrument": '"Instrument Sans"',
          "--font-redhat": '"Red Hat Display"',
          "--font-source-code": '"Source Code Pro"',
        } as React.CSSProperties
      }
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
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
