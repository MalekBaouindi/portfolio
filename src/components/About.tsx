import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs sm:text-sm text-accent-2 tracking-[0.3em] uppercase">
            01 · Profil
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-6 max-w-3xl text-xl sm:text-2xl leading-relaxed text-foreground/85">
            Expérience concrète en déploiement et sécurisation
            d&apos;infrastructures cloud, pipelines CI/CD, intégration
            IA/LLM et pipelines data/BI. À l&apos;aise côté infrastructure
            comme côté développement full-stack, forte culture
            d&apos;équipe (projets collectifs, engagements associatifs).
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { k: "121", v: "builds pipeline sécurisés" },
              { k: "0", v: "vuln. sur images prod" },
              { k: "10", v: "scanners de sécurité intégrés" },
              { k: "0%", v: "taux de succès d'attaque (Airlock)" },
            ].map((stat) => (
              <div
                key={stat.v}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 font-mono"
              >
                <div className="text-3xl font-bold text-accent">{stat.k}</div>
                <div className="mt-1 text-xs text-foreground/50">{stat.v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
