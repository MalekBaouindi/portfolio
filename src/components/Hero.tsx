"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { site } from "@/lib/site";

const roles = ["Cloud", "DevSecOps", "IA appliquée", "Full-stack"];

const ghost =
  "inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm transition-colors hover:border-accent/50 hover:text-accent";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center px-6 pb-16 pt-28"
    >
      <div className="mx-auto w-full max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/5 px-3 py-1 font-mono text-xs text-accent sm:text-sm"
        >
          <span className="pulse-dot" aria-hidden="true" />
          {site.availability}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glow-text mt-6 text-5xl font-bold leading-[1.05] sm:text-7xl"
        >
          Malek{" "}
          <br />
          Baouindi
        </motion.h1>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 flex flex-wrap gap-2 font-mono text-xs sm:text-sm"
          aria-label="Domaines"
        >
          {roles.map((r, i) => (
            <li
              key={r}
              className="rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-accent"
            >
              <span aria-hidden="true">
                {`${String(i + 1).padStart(2, "0")} // `}
              </span>
              {r}
            </li>
          ))}
        </motion.ul>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-8 max-w-2xl text-base text-foreground/75 sm:text-lg"
        >
          Élève ingénieur en dernière année à ESPRIT (Architecture IT &amp;
          Cloud Computing). Chez Amen Bank, j&apos;ai sécurisé de bout en bout
          un pipeline CI/CD bancaire. Avec mon équipe, nous avons monté un
          cloud privé OpenStack / Kubernetes. Et je développe des applications
          full-stack (React, Next.js, Spring Boot) et des systèmes IA : RAG,
          agents LLM, sécurité MCP.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-3 font-mono text-sm text-foreground/50"
        >
          {site.location} · Mobilité : France · Cloud, DevOps/DevSecOps ou IA
          appliquée
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            Voir les projets
            <ArrowDownRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
          </a>
          <a href={site.cv} download className={ghost}>
            <Download size={16} aria-hidden="true" /> CV (PDF)
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className={ghost}>
            <GithubIcon size={16} /> GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={ghost}>
            <LinkedinIcon size={16} /> LinkedIn
          </a>
          <a href={`mailto:${site.email}`} className={ghost}>
            <Mail size={16} aria-hidden="true" /> Contact
          </a>
        </motion.div>
      </div>
    </section>
  );
}
