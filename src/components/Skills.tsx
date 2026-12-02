import Reveal from "./Reveal";

const groups = [
  {
    label: "Cloud & IaC",
    items: ["OpenStack", "Kubernetes", "Docker", "Terraform", "Ansible", "AWS", "Prometheus", "Grafana"],
  },
  {
    label: "CI/CD & Sécurité",
    items: ["GitLab CI", "Jenkins", "SonarQube", "Semgrep", "Trivy", "Gitleaks", "OWASP ZAP", "Hadolint", "Cosign", "SBOM", "Harbor"],
  },
  {
    label: "Développement",
    items: ["Spring Boot", "Node.js", "React", "Angular", "Next.js", "TypeScript", "Python", "FastAPI", "Flask", "REST"],
  },
  {
    label: "Data & IA",
    items: ["PostgreSQL", "MongoDB", "SQL Server", "LLM / RAG / Graph RAG", "LangGraph", "Qdrant", "Neo4j", "Hugging Face", "scikit-learn", "Power BI", "SSIS"],
  },
  {
    label: "Sécurité IA & agents",
    items: ["Model Context Protocol (MCP)", "traçage de provenance", "détection d'exfiltration", "évaluation de garde-fous LLM"],
  },
  {
    label: "Outils",
    items: ["Git", "Linux", "Postman", "JWT", "Agile/Scrum", "n8n"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs sm:text-sm text-accent-2 tracking-[0.3em] uppercase">
            04 · Stack
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {groups.map((g, i) => (
            <Reveal key={g.label} delay={i * 0.05}>
              <div>
                <h3 className="font-mono text-sm text-foreground/50">
                  {g.label}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-sm text-foreground/80 transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 p-5">
              <p className="font-mono text-xs text-foreground/40">Formation</p>
              <p className="mt-2 text-sm text-foreground/80">
                Cycle Ingénieur — Architecture IT &amp; Cloud Computing
                (ArcTic), ESPRIT (2024 → présent)
              </p>
              <p className="mt-1 text-sm text-foreground/80">
                Licence en Business Intelligence, FSEG Tunis (2021 → 2024)
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-5">
              <p className="font-mono text-xs text-foreground/40">
                Certifications
              </p>
              <p className="mt-2 text-sm text-foreground/80">
                AWS Academy Graduate — Cloud Foundations
              </p>
              <p className="mt-1 text-sm text-foreground/80">
                CCNA : Switching, Routing, and Wireless Essentials — Cisco
                Networking Academy, ESPRIT
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
