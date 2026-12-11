import type { JSX } from "react";
import { ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { GithubIcon } from "./icons";
import { AirlockArt, ArcticArt, FrameRagArt, AggregatorArt } from "./ProjectArt";

type Project = {
  name: string;
  tag: string;
  context: string;
  repo?: string;
  demo?: string;
  desc: string;
  metric: string;
  stack: string[];
  Art: () => JSX.Element;
};

const projects: Project[] = [
  {
    name: "Airlock",
    tag: "Sécurité des agents IA",
    context: "Projet personnel · oct. 2026",
    repo: "https://github.com/MalekBaouindi/airlock",
    desc: "Passerelle de sécurité runtime pour le Model Context Protocol (MCP) : un proxy qui s'interpose sur le trafic entre un agent IA et ses serveurs d'outils. Traçage de provenance des données (taint tracking), détection structurelle, politique de sortie et journal d'audit hash-chaîné.",
    metric:
      "0% de succès d'attaque et 0% de faux positifs sur le jeu de test retenu (OWASP MCP03, arXiv), avec étude d'ablation par couche",
    stack: ["Python", "MCP SDK", "llama-server", "CI"],
    Art: AirlockArt,
  },
  {
    name: "ArcTic",
    tag: "Cloud privé & plateforme IA",
    context: "Projet d'équipe · ESPRIT · 2025 → 2026",
    desc: "Cloud privé complet, de l'IaaS au SaaS : provisionnement automatisé et orchestration de conteneurs. Un chatbot IA déduit et provisionne l'infrastructure à partir d'une description en langage naturel. Plateforme Incubator : matching startups/investisseurs par IA, transcription de réunions, messagerie temps réel.",
    metric: "Plateforme Incubator déployée sur notre cloud privé",
    stack: ["OpenStack", "Kubernetes", "Docker", "Terraform", "Ansible", "LLM"],
    Art: ArcticArt,
  },
  {
    name: "FrameRAG",
    tag: "Comparateur de frameworks RAG",
    context: "Projet personnel · 2026",
    repo: "https://github.com/MalekBaouindi/FrameRAG",
    demo: "https://framerag-frontend.onrender.com/",
    desc: "RAG + Graph RAG + agents multi-LLM (LangGraph) pour comparer LangChain, LlamaIndex et Haystack : recherche hybride dense/sparse, requêtes de graphe de connaissances, orchestration multi-agents, évaluation de la fidélité des réponses (RAGAS).",
    metric: "API FastAPI + interface Streamlit, déployé en ligne",
    stack: ["Python", "FastAPI", "LangGraph", "Qdrant", "Neo4j", "Groq", "Streamlit", "Docker"],
    Art: FrameRagArt,
  },
  {
    name: "Agrégateur d'offres de stage",
    tag: "Scraping full-stack",
    context: "Projet personnel",
    desc: "Application full-stack de scraping planifié des offres et pages carrières de 24 entreprises tunisiennes, avec une liste consolidée consultable.",
    metric: "24 entreprises suivies automatiquement",
    stack: ["Next.js 14", "TypeScript", "Tailwind", "Playwright", "SQLite / Drizzle ORM"],
    Art: AggregatorArt,
  },
];

const linkClass =
  "inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-foreground/70 transition-colors hover:border-accent/50 hover:text-accent";

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionLabel n="03" title="Projets" />

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-accent/40">
                <div aria-hidden="true">
                  <p.Art />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-accent-2">
                  {p.tag}
                </p>
                <p className="mt-1 font-mono text-[11px] text-foreground/45">
                  {p.context}
                </p>
                <p className="mt-3 text-sm text-foreground/75">{p.desc}</p>
                <p className="mt-3 flex gap-2 font-mono text-xs text-accent">
                  <span aria-hidden="true">✓</span>
                  <span>{p.metric}</span>
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stack">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[11px] text-foreground/60"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                {(p.repo || p.demo) && (
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className={linkClass}
                        aria-label={`Code source de ${p.name} sur GitHub`}
                      >
                        <GithubIcon size={14} /> Code
                      </a>
                    )}
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className={linkClass}
                        aria-label={`Démo en ligne de ${p.name}`}
                      >
                        <ExternalLink size={14} aria-hidden="true" /> Démo
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center font-mono text-sm text-foreground/50">
            Plus de code sur{" "}
            <a
              href="https://github.com/MalekBaouindi"
              target="_blank"
              rel="noreferrer"
              className="text-accent-2 underline-offset-4 hover:text-accent hover:underline"
            >
              github.com/MalekBaouindi
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
