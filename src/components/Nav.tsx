"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { site } from "@/lib/site";

const links = [
  { href: "#about", label: "Profil" },
  { href: "#experience", label: "Expérience" },
  { href: "#projects", label: "Projets" },
  { href: "#skills", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Surligne la section visible à l'écran.
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 200) setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Ferme le menu mobile avec Échap.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-colors ${
        open
          ? "border-white/5 bg-background/95"
          : scrolled
            ? "border-white/5 bg-background/80"
            : "border-transparent bg-background/40"
      }`}
    >
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 font-mono text-sm"
      >
        <a
          href="#top"
          className="font-bold tracking-widest text-gradient"
          aria-label="Malek Baouindi, retour en haut"
          onClick={() => setOpen(false)}
        >
          MB<span className="text-foreground/40">_</span>
        </a>

        <ul className="hidden items-center gap-6 text-foreground/60 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className={`transition-colors hover:text-accent-2 ${
                  active === l.href ? "text-accent-2" : ""
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={site.cv}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-1.5 text-white transition-opacity hover:opacity-90"
            >
              <Download size={14} aria-hidden="true" /> CV
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 p-2 text-foreground/70 hover:text-accent-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="mx-auto flex max-w-5xl flex-col gap-1 px-6 pb-6 font-mono text-base md:hidden"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-2 py-2.5 transition-colors hover:bg-white/[0.04] hover:text-accent-2 ${
                  active === l.href ? "text-accent-2" : "text-foreground/75"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a
              href={site.cv}
              download
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-sm font-medium text-white"
            >
              <Download size={16} aria-hidden="true" /> Télécharger le CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
