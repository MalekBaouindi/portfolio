import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { site } from "@/lib/site";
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
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name, url: site.github }],
  keywords: [
    "Malek Baouindi",
    "PFE",
    "stage de fin d'études",
    "DevSecOps",
    "DevOps",
    "Cloud",
    "Kubernetes",
    "OpenStack",
    "IA appliquée",
    "RAG",
    "LLM",
    "full-stack",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "fr_FR",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    firstName: "Malek",
    lastName: "Baouindi",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070a",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Élève ingénieur Cloud / DevSecOps & IA appliquée",
  url: site.url,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Le Bardo, Tunis",
    addressCountry: "TN",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "ESPRIT" },
    { "@type": "CollegeOrUniversity", name: "FSEG Tunis" },
  ],
  knowsAbout: [
    "DevSecOps",
    "CI/CD",
    "Kubernetes",
    "OpenStack",
    "Terraform",
    "RAG",
    "LLM",
    "Model Context Protocol",
    "React",
    "Next.js",
    "Spring Boot",
  ],
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-background"
        >
          Aller au contenu
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
