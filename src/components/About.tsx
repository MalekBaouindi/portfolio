import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const stats = [
  { k: "121", v: "builds du pipeline sécurisé (Amen Bank)" },
  { k: "0", v: "vulnérabilité sur les images de production" },
  { k: "10", v: "scanners de sécurité intégrés au pipeline" },
  { k: "0%", v: "de succès d'attaque sur le jeu de test (Airlock)" },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionLabel n="01" title="Profil" />
        <Reveal delay={0.05}>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-foreground/85 sm:text-2xl">
            Expérience concrète en déploiement et sécurisation
            d&apos;infrastructures cloud, pipelines CI/CD, intégration
            IA/LLM et pipelines data/BI. À l&apos;aise côté infrastructure
            comme côté développement full-stack, forte culture
            d&apos;équipe (projets collectifs, engagements associatifs).
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {stats.map((stat) => (
              <div
                key={stat.v}
                className="flex flex-col-reverse rounded-2xl border border-white/5 bg-white/[0.02] p-5 font-mono"
              >
                <dt className="mt-1 text-xs leading-snug text-foreground/55">
                  {stat.v}
                </dt>
                <dd className="text-3xl font-bold text-accent">{stat.k}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
