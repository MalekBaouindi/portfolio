import { ArrowUpRight, Download, Mail } from "lucide-react";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./icons";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contact" className="relative px-6 pb-12 pt-16 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface px-6 py-16 text-center sm:px-12 sm:py-20">
            <div aria-hidden="true" className="aurora -left-24 -top-24 h-[320px] w-[320px] bg-accent opacity-50" />
            <div aria-hidden="true" className="aurora -bottom-24 -right-24 h-[320px] w-[320px] bg-accent-2 opacity-35" />
            <div className="bg-grid" aria-hidden="true" />

            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-2 sm:text-sm">
                <span aria-hidden="true">05 · </span>Contact
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
                Parlons <span className="text-gradient">PFE.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-foreground/70">
                {site.availability} · Cloud, DevOps/DevSecOps ou IA appliquée ·
                Mobilité France. Pour un stage en France, la convention se valide
                en ligne côté entreprise et je m&apos;occupe du visa.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 font-mono text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.8)] transition-transform hover:-translate-y-0.5"
                >
                  <Mail size={16} aria-hidden="true" /> {site.email}
                </a>
                <a
                  href={site.cv}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-sm transition-colors hover:border-accent-2/50 hover:text-accent-2"
                >
                  <Download size={16} aria-hidden="true" /> Télécharger le CV
                </a>
              </div>

              <div className="mt-8 flex items-center justify-center gap-3">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-sm text-foreground/65 transition-colors hover:text-accent-2"
                >
                  <LinkedinIcon size={16} /> LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-sm text-foreground/65 transition-colors hover:text-accent-2"
                >
                  <GithubIcon size={16} /> GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-10 text-center font-mono text-[11px] text-muted/70">
          © 2026 {site.name} · {site.location}
        </p>
      </div>
    </footer>
  );
}
