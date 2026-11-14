import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactBar from "@/components/layout/ContactBar";
import { doctor } from "@/content/site";
import { ALLOW_INDEXING } from "@/lib/site";
import NoticeBanner from "@/components/layout/NoticeBanner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${doctor.name} | Hematologista`,
    template: `%s | ${doctor.name}`,
  },
  description:
    "Dr. Marco Aurélio Sartori, médico hematologista. Formado pela FMUSP, com residência no Hospital das Clínicas em Clínica Médica e em Hematologia e Hemoterapia.",
  // Indexação só é liberada via NEXT_PUBLIC_ALLOW_INDEXING=true (Fase 5).
  robots: ALLOW_INDEXING
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${fraunces.variable}`}
    >
      <body className="pb-24 md:pb-0" suppressHydrationWarning>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-surface"
        >
          Ir para o conteúdo
        </a>
        <Header />
        <NoticeBanner />
        <main id="conteudo">{children}</main>
        <Footer />
        <ContactBar />
      </body>
    </html>
  );
}
