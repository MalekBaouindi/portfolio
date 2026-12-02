import Reveal from "./Reveal";
import { GithubIcon } from "./icons";
import { AirlockArt, ArcticArt, FrameRagArt, AggregatorArt } from "./ProjectArt";

const projects = [
  {
    name: "Airlock",
    tag: "Sécurité des agents IA",
    link: "https://github.com/MalekBaouindi/airlock",
    desc: "Passerelle de sécurité runtime pour le Model Context Protocol (MCP) : proxy qui s'interpose sur le trafic entre un agent IA et ses serveurs d'outils, traçage de provenance des données (taint tracking), détection structurelle, politique de sortie, journal d'audit hash-chaîné.",
    metric: "0% de taux de succès d'attaque, 0% de faux positifs (corpus OWASP MCP03, arXiv)",
    stack: ["Python", "MCP SDK", "llama-server", "CI"],
    Art: AirlockArt,
  },
  {
    name: "ArcTic",
    tag: "Cloud privé & plateforme IA",
    desc: "Cloud privé complet (projet d'équipe, ESPRIT) : provisionnement automatisé et orchestration de conteneurs de l'IaaS au SaaS, chatbot IA de provisioning en langage naturel, plateforme Incubator (matching startups/investisseurs par IA, transcription de réunions, messagerie temps réel).",
    metric: "Nous avons déployé l'ensemble sur le cloud privé",
    stack: ["OpenStack", "Kubernetes", "Docker", "Terraform", "Ansible", "LLM"],
    Art: ArcticArt,
  },
  {
    name: "FrameRAG",
    tag: "Comparateur de frameworks RAG",
    desc: "RAG + Graph RAG + agents multi-LLM (LangGraph) pour comparer LangChain, LlamaIndex et Haystack : recherche hybride dense/sparse, requêtes de graphe de connaissances, orchestration multi-agents, évaluation de la fidélité des réponses (RAGAS).",
    metric: "API FastAPI + interface Streamlit, déployé en ligne",
    stack: ["Python", "FastAPI", "LangGraph", "Qdrant", "Neo4j", "Groq", "Streamlit"],
    Art: FrameRagArt,
  },
  {
    name: "Agrégateur d'offres de stage",
    tag: "Scraping full-stack",
    desc: "Application full-stack de scraping planifié des offres et pages carrières de 24 entreprises tunisiennes.",
    metric: "24 entreprises suivies automatiquement",
    stack: ["Next.js 14", "TypeScript", "Tailwind", "Playwright", "SQLite / Drizzle ORM"],
    Art: AggregatorArt,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs sm:text-sm text-accent-2 tracking-[0.3em] uppercase">
            03 · Projets
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-accent/40">
                <p.Art />
                <div className="mt-4 flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-foreground/40 transition-colors group-hover:text-accent"
                    >
                      <GithubIcon size={18} />
                    </a>
                  )}
                </div>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-accent-2">
                  {p.tag}
                </p>
                <p className="mt-3 text-sm text-foreground/70">{p.desc}</p>
                <p className="mt-3 font-mono text-xs text-accent">
                  ✓ {p.metric}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[11px] text-foreground/60"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
