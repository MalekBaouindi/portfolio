import type { JSX } from "react";
import { GithubIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import AirlockTerminal from "./mockups/AirlockTerminal";
import ArcticChat from "./mockups/ArcticChat";
import FrameRagCapture from "./mockups/FrameRagCapture";
import AggregatorDashboard from "./mockups/AggregatorDashboard";

type Project = {
  name: string;
  tag: string;
  tone: string;
  context: string;
  repo?: string;
  desc: string;
  points: string[];
  stack: string[];
  Visual: () => JSX.Element;
};

const projects: Project[] = [
  {
    name: "Airlock",
    tag: "Sécurité des agents IA",
    tone: "text-accent-3",
    context: "Projet personnel · oct. 2026",
    repo: "https://github.com/MalekBaouindi/airlock",
    desc: "Passerelle de sécurité runtime pour le Model Context Protocol (MCP) : un proxy qui s'interpose sur le trafic entre un agent IA et ses serveurs d'outils.",
    points: [
      "Traçage de provenance des données (taint tracking), détection structurelle, politique de sortie",
      "Journal d'audit inaltérable, hash-chaîné",
      "0% de succès d'attaque et 0% de faux positifs sur le jeu de test retenu (OWASP MCP03, arXiv), étude d'ablation par couche",
    ],
    stack: ["Python", "MCP SDK", "llama-server", "CI"],
    Visual: AirlockTerminal,
  },
  {
    name: "ArcTic",
    tag: "Cloud privé & plateforme IA",
    tone: "text-accent-2",
    context: "Projet d'équipe · ESPRIT · 2025 → 2026",
    desc: "Cloud privé complet, de l'IaaS au SaaS : provisionnement automatisé et orchestration de conteneurs.",
    points: [
      "Chatbot IA de provisioning : déduit et provisionne l'infrastructure à partir d'une description en langage naturel",
      "Plateforme Incubator (matching startups/investisseurs par IA, transcription de réunions, messagerie temps réel) déployée sur notre cloud privé",
    ],
    stack: ["OpenStack", "Kubernetes", "Docker", "Terraform", "Ansible", "LLM"],
    Visual: ArcticChat,
  },
  {
    name: "FrameRAG",
    tag: "Comparateur de frameworks RAG",
    tone: "text-[#c4b5fd]",
    context: "Projet personnel · 2026",
    repo: "https://github.com/MalekBaouindi/FrameRAG",
    desc: "RAG + Graph RAG + agents multi-LLM (LangGraph) pour comparer LangChain, LlamaIndex et Haystack.",
    points: [
      "Recherche hybride dense/sparse, requêtes de graphe de connaissances, orchestration multi-agents",
      "API FastAPI, interface Streamlit, déployé en ligne ; évaluation de la fidélité des réponses (RAGAS)",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "Qdrant", "Neo4j", "Groq", "Streamlit", "Docker"],
    Visual: FrameRagCapture,
  },
  {
    name: "Agrégateur d'offres de stage",
    tag: "Scraping full-stack",
    tone: "text-warm",
    context: "Projet personnel",
    desc: "Application full-stack de scraping planifié des offres et pages carrières de 24 entreprises tunisiennes.",
    points: ["Collecte planifiée avec Playwright, stockage SQLite / Drizzle ORM, interface Next.js"],
    stack: ["Next.js 14", "TypeScript", "Tailwind", "Playwright", "SQLite / Drizzle ORM"],
    Visual: AggregatorDashboard,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden px-6 py-20 sm:py-24">
      <div aria-hidden="true" className="aurora -right-40 top-1/4 h-[420px] w-[420px] bg-accent opacity-25" />
      <div aria-hidden="true" className="aurora -left-40 bottom-1/4 h-[380px] w-[380px] bg-accent-2 opacity-20" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading n="03" eyebrow="Projets" title="Ce que j'ai construit." />

        <div className="mt-16 space-y-24 sm:space-y-32">
          {projects.map((p, i) => (
            <article
              key={p.name}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal className={i % 2 === 1 ? "lg:order-2" : undefined}>
                <p.Visual />
              </Reveal>
              <Reveal delay={0.08}>
                <p className="font-mono text-xs text-muted">
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")} · </span>
                  {p.context}
                </p>
                <h3 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{p.name}</h3>
                <p className={`mt-1 font-mono text-xs uppercase tracking-wider ${p.tone}`}>{p.tag}</p>
                <p className="mt-5 text-foreground/80">{p.desc}</p>
                <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-0.5 text-accent-3">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-foreground/70">
                      {s}
                    </li>
                  ))}
                </ul>
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Code source de ${p.name} sur GitHub`}
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-sm transition-colors hover:border-accent-2/50 hover:text-accent-2"
                  >
                    <GithubIcon size={16} /> Voir le code
                  </a>
                )}
              </Reveal>
            </article>
          ))}
        </div>

        <Reveal>
          <p className="mt-24 text-center font-mono text-sm text-muted">
            Plus de code sur{" "}
            <a
              href="https://github.com/MalekBaouindi"
              target="_blank"
              rel="noreferrer"
              className="text-accent-2 underline-offset-4 hover:underline"
            >
              github.com/MalekBaouindi
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
