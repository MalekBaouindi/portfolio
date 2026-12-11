import { Download, Mail, Phone } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { GithubIcon, LinkedinIcon } from "./icons";
import { site } from "@/lib/site";

const ghost =
  "inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm transition-colors hover:border-accent/50 hover:text-accent";

export default function Footer() {
  return (
    <footer id="contact" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl text-center">
        <SectionLabel n="05" title="Contact" />
        <Reveal>
          <p className="glow-text mt-4 text-4xl font-bold sm:text-6xl">
            Parlons PFE.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-foreground/65">
            {site.availability} · Cloud, DevOps/DevSecOps ou IA appliquée ·
            Mobilité France. Pour un stage en France, la convention se valide
            en ligne côté entreprise et je m&apos;occupe du visa.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              <Mail size={16} aria-hidden="true" /> {site.email}
            </a>
            <a href={site.cv} download className={ghost}>
              <Download size={16} aria-hidden="true" /> Télécharger le CV
            </a>
            <a href={site.phoneHref} className={ghost}>
              <Phone size={16} aria-hidden="true" /> {site.phone}
            </a>
          </div>
          <div className="mt-6 flex items-center justify-center gap-5 text-foreground/55">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-1 hover:text-accent"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-1 hover:text-accent"
            >
              <LinkedinIcon size={20} />
            </a>
          </div>
        </Reveal>

        <p className="mt-20 font-mono text-[11px] text-foreground/35">
          © 2026 {site.name} · {site.location}
        </p>
      </div>
    </footer>
  );
}
