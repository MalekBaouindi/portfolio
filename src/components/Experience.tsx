import Reveal from "./Reveal";

const jobs = [
  {
    period: "juil. → sept. 2026",
    title: "Stagiaire DevSecOps",
    org: "Amen Bank, Tunis",
    link: "https://github.com/MalekBaouindi/devsecops-banking-pipeline",
    linkLabel: "devsecops-banking-pipeline",
    points: [
      "Sécurisation de bout en bout d'un pipeline CI/CD bancaire (19 étapes) : 10 scanners de sécurité (SAST, secrets, dépendances, conteneurs, DAST, supply chain), signature et vérification des images (Cosign), reporting automatisé",
      "Plateforme interne d'archivage des rapports de sécurité ; mise en production sécurisée avec rollback automatique sur échec des sondes de santé",
      "121 builds exécutés : 0 vulnérabilité sur les images de production (scan continu Harbor), 3/3 images signées et vérifiées, 41 tests automatisés",
    ],
    stack: [
      "GitLab",
      "Jenkins",
      "SonarQube",
      "Semgrep",
      "Gitleaks",
      "Trivy",
      "OWASP ZAP",
      "Cosign",
      "Docker",
      "Harbor",
      "Spring Boot",
      "React",
      "PostgreSQL",
    ],
  },
  {
    period: "juin → sept. 2025",
    title: "Stagiaire Développement Web & IA",
    org: "Brandspective SARL, Tunis",
    points: [
      "Développement du site de l'agence et conception d'un chatbot RAG avec collecte de données automatisée",
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "LLM (Groq / Llama 3.3)", "RAG"],
  },
  {
    period: "févr. → juin 2024",
    title: "Stagiaire BI & Data Engineering (PFE Licence)",
    org: "Zitouna Payment, Tunis",
    points: [
      "Solution de dashboarding pour IZI Payment : pipeline ETL, rapports et application web de consultation à authentification sécurisée",
    ],
    stack: ["Python (pandas)", "SSIS", "SQL Server", "Power BI", "React", "JWT"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs sm:text-sm text-accent-2 tracking-[0.3em] uppercase">
            02 · Expérience
          </p>
        </Reveal>

        <div className="mt-10 space-y-10">
          {jobs.map((job, i) => (
            <Reveal key={job.org} delay={i * 0.08}>
              <div className="relative border-l border-white/10 pl-6">
                <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
                <p className="font-mono text-xs text-foreground/40">
                  {job.period}
                </p>
                <h3 className="mt-1 text-xl font-semibold sm:text-2xl">
                  {job.title}
                </h3>
                <p className="text-foreground/60">{job.org}</p>
                {job.link && (
                  <a
                    href={job.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block font-mono text-xs text-accent-2 hover:text-accent"
                  >
                    → {job.linkLabel}
                  </a>
                )}
                <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="text-accent">▹</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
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
