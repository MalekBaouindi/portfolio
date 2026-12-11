import { Award, GraduationCap, Languages, Users } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const groups = [
  {
    label: "Cloud & IaC",
    dot: "bg-accent-2",
    items: ["OpenStack", "Kubernetes", "Docker", "Terraform", "Ansible", "AWS (fondamentaux)", "Prometheus", "Grafana"],
  },
  {
    label: "CI/CD & Sécurité",
    dot: "bg-accent-3",
    items: ["GitLab CI", "Jenkins", "SonarQube", "Semgrep", "Trivy", "Gitleaks", "OWASP ZAP", "Hadolint", "Cosign", "SBOM", "Harbor"],
  },
  {
    label: "Développement",
    dot: "bg-warm",
    items: ["Spring Boot", "Node.js", "React", "Angular", "Next.js", "TypeScript", "Python", "FastAPI", "Flask", "REST"],
  },
  {
    label: "Data & IA",
    dot: "bg-accent",
    items: ["PostgreSQL", "MongoDB", "SQL Server", "LLM / RAG / Graph RAG", "LangGraph", "Qdrant", "Neo4j", "Hugging Face", "scikit-learn", "Power BI", "SSIS"],
  },
  {
    label: "Sécurité IA & agents",
    dot: "bg-danger",
    items: ["Model Context Protocol (MCP)", "traçage de provenance", "détection d'exfiltration", "évaluation de garde-fous LLM"],
  },
  {
    label: "Outils",
    dot: "bg-foreground/60",
    items: ["Git", "Linux", "Postman", "JWT", "Agile/Scrum", "n8n"],
  },
];

const cards = [
  {
    Icon: GraduationCap,
    label: "Formation",
    lines: [
      "Cycle Ingénieur — Architecture IT & Cloud Computing (ArcTic), ESPRIT (2024 → présent)",
      "Licence en Business Intelligence, FSEG Tunis (2021 → 2024)",
    ],
  },
  {
    Icon: Award,
    label: "Certifications",
    lines: [
      "AWS Academy Graduate — Cloud Foundations",
      "CCNA : Switching, Routing, and Wireless Essentials — Cisco Networking Academy, ESPRIT",
    ],
  },
  {
    Icon: Users,
    label: "Engagement",
    lines: [
      "Co-fondateur d'une startup ayant obtenu le pré-label Startup Act (Tunisie)",
      "Vice-Président JCI · Trésorier Rotaract Club",
      "Consultant Optima & Métis Junior Entreprise",
    ],
  },
  {
    Icon: Languages,
    label: "Langues",
    lines: ["Français (B2) · Anglais (B2) · Arabe (langue maternelle)"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading n="04" eyebrow="Stack" title="Les outils du quotidien." />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.label} delay={i * 0.05} className="h-full">
              <div className="h-full rounded-2xl border border-white/[0.07] bg-surface/70 p-5">
                <h3 className="flex items-center gap-2 font-mono text-sm text-foreground/80">
                  <span aria-hidden="true" className={`h-2 w-2 rounded-full ${g.dot}`} />
                  {g.label}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[13px] text-foreground/80 transition-colors hover:border-accent-2/50 hover:text-accent-2"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {cards.map(({ Icon, label, lines }, i) => (
            <Reveal key={label} delay={0.05 + i * 0.04} className="h-full">
              <div className="card-glow flex h-full gap-4 rounded-2xl p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-[#c4b5fd]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{label}</h3>
                  {lines.map((l, j) => (
                    <p key={l} className={`${j === 0 ? "mt-2" : "mt-1"} text-sm text-foreground/85`}>
                      {l}
                    </p>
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
