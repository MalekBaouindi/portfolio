import Reveal from "./Reveal";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

export default function Footer() {
  return (
    <footer id="contact" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="font-mono text-xs sm:text-sm text-accent-2 tracking-[0.3em] uppercase">
            05 · Contact
          </p>
          <h2 className="glow-text mt-4 text-4xl font-bold sm:text-6xl">
            Parlons PFE.
          </h2>
          <p className="mt-4 text-foreground/60">
            Disponible pour un stage de fin d&apos;études dès décembre 2026 ·
            Cloud, DevOps/DevSecOps ou IA appliquée · Mobilité France
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:baouindi.malek@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-sm font-medium text-[#05070a]"
            >
              <Mail size={16} /> baouindi.malek@gmail.com
            </a>
            <a
              href="tel:+21696522279"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm hover:border-accent/50 hover:text-accent"
            >
              <Phone size={16} /> +216 96 522 279
            </a>
          </div>
          <div className="mt-6 flex items-center justify-center gap-5 text-foreground/50">
            <a
              href="https://github.com/MalekBaouindi"
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href="https://linkedin.com/in/malekbaouindi"
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent"
            >
              <LinkedinIcon size={20} />
            </a>
          </div>
        </Reveal>

        <p className="mt-20 font-mono text-[11px] text-foreground/30">
          © 2026 Malek Baouindi — Le Bardo, Tunis
        </p>
      </div>
    </footer>
  );
}
