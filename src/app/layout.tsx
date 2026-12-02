import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Malek Baouindi — Cloud / DevSecOps & IA appliquée",
  description:
    "Élève ingénieur Cloud / DevSecOps & IA appliquée. Pipelines CI/CD sécurisés, infra as code, RAG & agents LLM, full-stack. Disponible pour un PFE dès décembre 2026.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#05070a] text-[#e6f1ec]">
        {children}
      </body>
    </html>
  );
}
