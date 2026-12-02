"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const roles = [
  "Cloud",
  "DevSecOps",
  "IA appliquée",
  "Full-stack",
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center px-6 pt-24"
    >
      <div className="mx-auto w-full max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs sm:text-sm text-accent-2 tracking-[0.3em] uppercase"
        >
          whoami
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glow-text mt-4 text-5xl font-bold leading-[1.05] sm:text-7xl"
        >
          Malek
          <br />
          Baouindi
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 flex flex-wrap gap-2 font-mono text-xs sm:text-sm"
        >
          {roles.map((r, i) => (
            <span
              key={r}
              className="rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-accent"
            >
              {String(i + 1).padStart(2, "0")} // {r}
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-8 max-w-2xl text-base sm:text-lg text-foreground/70"
        >
          Élève ingénieur en dernière année (ESPRIT, Architecture IT &amp;
          Cloud Computing). Je sécurise des pipelines CI/CD bancaires, je
          provisionne des infras cloud en code, et je construis des agents
          IA qui tiennent debout en production. À l&apos;aise aussi côté
          développement full-stack.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-3 font-mono text-sm text-foreground/50"
        >
          Le Bardo, Tunis · Mobilité : France · Recherche un PFE dès
          décembre 2026
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-sm font-medium text-[#05070a] transition-transform hover:-translate-y-0.5"
          >
            Voir les projets
            <ArrowDownRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
          </a>
          <a
            href="https://github.com/MalekBaouindi"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm transition-colors hover:border-accent/50 hover:text-accent"
          >
            <GithubIcon size={16} /> GitHub
          </a>
          <a
            href="https://linkedin.com/in/malekbaouindi"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm transition-colors hover:border-accent/50 hover:text-accent"
          >
            <LinkedinIcon size={16} /> LinkedIn
          </a>
          <a
            href="mailto:baouindi.malek@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Mail size={16} /> Contact
          </a>
        </motion.div>
      </div>
    </section>
  );
}
