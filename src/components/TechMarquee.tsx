const techs = [
  "Kubernetes",
  "OpenStack",
  "Terraform",
  "Ansible",
  "Docker",
  "Jenkins",
  "GitLab CI",
  "SonarQube",
  "Trivy",
  "Cosign",
  "React",
  "Next.js",
  "Angular",
  "TypeScript",
  "Spring Boot",
  "Node.js",
  "Python",
  "FastAPI",
  "LangGraph",
  "Qdrant",
  "Neo4j",
  "PostgreSQL",
];

const dots = ["bg-accent", "bg-accent-2", "bg-accent-3"];

/** Bandeau défilant des technos (s'arrête au survol et si « réduire les animations »). */
export default function TechMarquee() {
  const row = (hidden: boolean) =>
    techs.map((t, i) => (
      <li
        key={`${hidden ? "b" : "a"}-${t}`}
        aria-hidden={hidden || undefined}
        className="flex shrink-0 items-center gap-2.5 px-5 font-mono text-sm text-foreground/70"
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dots[i % 3]}`} />
        {t}
      </li>
    ));

  return (
    <div className="marquee relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-4">
      <ul className="marquee-track" aria-label="Technologies">
        {row(false)}
        {row(true)}
      </ul>
    </div>
  );
}
