import { BrainCircuit, Cloud, Code2, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const domains = [
  {
    Icon: ShieldCheck,
    title: "DevSecOps",
    text: "Pipeline CI/CD bancaire en 19 étapes : secrets, SAST, dépendances, conteneurs, DAST, signature des images.",
    tone: "text-accent-3 bg-accent-3/10 ring-accent-3/25",
  },
  {
    Icon: Cloud,
    title: "Cloud & IaC",
    text: "Cloud privé de l'IaaS au SaaS avec OpenStack, Kubernetes, Terraform et Ansible (projet d'équipe ArcTic).",
    tone: "text-accent-2 bg-accent-2/10 ring-accent-2/25",
  },
  {
    Icon: BrainCircuit,
    title: "IA appliquée",
    text: "RAG et Graph RAG, agents LangGraph, chatbot de provisioning, sécurité des agents MCP.",
    tone: "text-[#c4b5fd] bg-accent/15 ring-accent/30",
  },
  {
    Icon: Code2,
    title: "Full-stack",
    text: "Applications livrées en React, Next.js, Angular, Spring Boot, Node.js et FastAPI.",
    tone: "text-warm bg-warm/10 ring-warm/25",
  },
];

const stats = [
  { k: "121", v: "builds du pipeline sécurisé (Amen Bank)" },
  { k: "10", v: "scanners de sécurité intégrés" },
  { k: "41", v: "tests automatisés" },
  { k: "0%", v: "de succès d'attaque sur le jeu de test (Airlock)" },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading n="01" eyebrow="Profil" title="Du pipeline à l'application." />
        <Reveal delay={0.05}>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground/75 sm:text-xl">
            Expérience concrète en déploiement et sécurisation
            d&apos;infrastructures cloud, pipelines CI/CD, intégration IA/LLM et
            pipelines data/BI. À l&apos;aise côté infrastructure comme côté
            développement full-stack, avec une forte culture d&apos;équipe
            (projets collectifs, engagements associatifs).
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {domains.map(({ Icon, title, text, tone }, i) => (
            <Reveal key={title} delay={i * 0.06} className="h-full">
              <div className="group h-full rounded-2xl border border-white/[0.07] bg-surface/70 p-6 transition-all hover:-translate-y-1 hover:border-white/15">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ring-1 ${tone}`}>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <dl className="card-glow mt-6 grid grid-cols-2 rounded-2xl sm:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.v}
                className={`flex flex-col-reverse p-6 ${i % 2 === 0 ? "border-r border-white/[0.06]" : ""} ${i < 2 ? "border-b border-white/[0.06] sm:border-b-0" : ""} ${i === 1 ? "sm:border-r" : ""}`}
              >
                <dt className="mt-1 text-xs leading-snug text-muted">{stat.v}</dt>
                <dd className="text-4xl font-bold text-gradient">{stat.k}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
