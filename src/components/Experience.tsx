import { GithubIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const jobs = [
  {
    period: "juil. → sept. 2026",
    title: "Stagiaire DevSecOps",
    org: "Amen Bank",
    city: "Tunis",
    context: "Projet FraudGuard, plateforme bancaire",
    initials: "AB",
    tone: "from-accent-3 to-accent-2",
    link: "https://github.com/MalekBaouindi/devsecops-banking-pipeline",
    points: [
      "Sécurisation de bout en bout d'un pipeline CI/CD bancaire (19 étapes) : 10 scanners de sécurité (SAST, secrets, dépendances, conteneurs, DAST, supply chain), signature et vérification des images (Cosign), reporting automatisé",
      "Plateforme interne d'archivage des rapports de sécurité ; mise en production sécurisée avec rollback automatique sur échec des sondes de santé",
      "121 builds exécutés : 0 vulnérabilité sur les images de production (scan continu Harbor), 3/3 images signées et vérifiées, 41 tests automatisés",
    ],
    stack: ["GitLab", "Jenkins", "SonarQube", "Semgrep", "Gitleaks", "Trivy", "OWASP ZAP", "Cosign", "Docker", "Harbor", "Spring Boot", "React", "PostgreSQL"],
  },
  {
    period: "juin → sept. 2025",
    title: "Stagiaire Développement Web & IA",
    org: "Brandspective SARL",
    city: "Tunis",
    initials: "BS",
    tone: "from-accent to-accent-2",
    points: [
      "Développement du site de l'agence et conception d'un chatbot RAG avec collecte de données automatisée",
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "LLM (Groq / Llama 3.3)", "RAG"],
  },
  {
    period: "févr. → juin 2024",
    title: "Stagiaire BI & Data Engineering (PFE Licence)",
    org: "Zitouna Payment",
    city: "Tunis",
    initials: "ZP",
    tone: "from-warm to-[#f472b6]",
    points: [
      "Solution de dashboarding pour IZI Payment : pipeline ETL, rapports et application web de consultation à authentification sécurisée",
    ],
    stack: ["Python (pandas)", "SSIS", "SQL Server", "Power BI", "React", "JWT"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading n="02" eyebrow="Expérience" title="Trois stages, trois terrains." />

        <ol className="relative mt-12 space-y-6 before:absolute before:bottom-4 before:left-[23px] before:top-4 before:w-px before:bg-gradient-to-b before:from-accent before:via-accent-2/40 before:to-transparent sm:before:left-[27px]">
          {jobs.map((job, i) => (
            <li key={job.org} className="relative">
              <Reveal delay={i * 0.08} className="flex gap-4 sm:gap-6">
                <span
                  aria-hidden="true"
                  className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${job.tone} font-mono text-sm font-bold text-background shadow-lg sm:h-14 sm:w-14`}
                >
                  {job.initials}
                </span>
                <div className="min-w-0 flex-1 rounded-2xl border border-white/[0.07] bg-surface/70 p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-xl font-semibold sm:text-2xl">{job.title}</h3>
                    <p className="font-mono text-xs text-accent-2">{job.period}</p>
                  </div>
                  <p className="mt-1 text-foreground/70">
                    {job.org} · {job.city}
                    {job.context && <span className="text-muted"> · {job.context}</span>}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-foreground/75">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
                    {job.stack.map((s) => (
                      <li key={s} className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-foreground/65">
                        {s}
                      </li>
                    ))}
                  </ul>
                  {job.link && (
                    <a
                      href={job.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent-2 hover:text-accent-3"
                    >
                      <GithubIcon size={14} /> Voir le pipeline sur GitHub
                    </a>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
