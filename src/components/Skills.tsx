import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const groups = [
  {
    label: "Cloud & IaC",
    items: ["OpenStack", "Kubernetes", "Docker", "Terraform", "Ansible", "AWS (fondamentaux)", "Prometheus", "Grafana"],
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

const cards = [
  {
    label: "Formation",
    lines: [
      "Cycle Ingénieur — Architecture IT & Cloud Computing (ArcTic), ESPRIT (2024 → présent)",
      "Licence en Business Intelligence, FSEG Tunis (2021 → 2024)",
    ],
  },
  {
    label: "Certifications",
    lines: [
      "AWS Academy Graduate — Cloud Foundations",
      "CCNA : Switching, Routing, and Wireless Essentials — Cisco Networking Academy, ESPRIT",
    ],
  },
  {
    label: "Engagement",
    lines: [
      "Co-fondateur d'une startup ayant obtenu le pré-label Startup Act (Tunisie)",
      "Vice-Président JCI · Trésorier Rotaract Club",
      "Consultant Optima & Métis Junior Entreprise",
    ],
  },
  {
    label: "Langues",
    lines: ["Français (B2) · Anglais (B2) · Arabe (langue maternelle)"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionLabel n="04" title="Stack" />

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {groups.map((g, i) => (
            <Reveal key={g.label} delay={i * 0.05}>
              <div>
                <h3 className="font-mono text-sm text-foreground/55">{g.label}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-sm text-foreground/80 transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={0.05 + i * 0.04} className="h-full">
              <div className="h-full rounded-2xl border border-white/10 p-5">
                <h3 className="font-mono text-xs text-foreground/50">{c.label}</h3>
                {c.lines.map((l, j) => (
                  <p
                    key={l}
                    className={`${j === 0 ? "mt-2" : "mt-1"} text-sm text-foreground/80`}
                  >
                    {l}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
