"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import PipelineCard from "./PipelineCard";
import { site } from "@/lib/site";

const roles = [
  { label: "Cloud", cls: "border-accent-2/30 bg-accent-2/10 text-accent-2" },
  { label: "DevSecOps", cls: "border-accent-3/30 bg-accent-3/10 text-accent-3" },
  { label: "IA appliquée", cls: "border-accent/40 bg-accent/15 text-[#c4b5fd]" },
  { label: "Full-stack", cls: "border-warm/30 bg-warm/10 text-warm" },
];

const ghost =
  "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-sm transition-colors hover:border-accent-2/50 hover:text-accent-2";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 pb-16 pt-28"
    >
      <div className="bg-grid" aria-hidden="true" />
      <div aria-hidden="true" className="aurora -left-40 -top-40 h-[480px] w-[480px] bg-accent" />
      <div aria-hidden="true" className="aurora -right-32 top-20 h-[420px] w-[420px] bg-accent-2 opacity-30" />
      <div aria-hidden="true" className="aurora bottom-0 left-1/3 h-[300px] w-[300px] bg-accent-3 opacity-20" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-accent-3/25 bg-accent-3/10 px-3 py-1 font-mono text-xs text-accent-3 sm:text-sm"
          >
            <span className="pulse-dot" aria-hidden="true" />
            {site.availability}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl"
          >
            Malek{" "}
            <br />
            <span className="text-gradient">Baouindi</span>
          </motion.h1>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 flex flex-wrap gap-2 font-mono text-xs sm:text-sm"
            aria-label="Domaines"
          >
            {roles.map((r, i) => (
              <li key={r.label} className={`rounded-full border px-3 py-1 ${r.cls}`}>
                <span aria-hidden="true">{`${String(i + 1).padStart(2, "0")} // `}</span>
                {r.label}
              </li>
            ))}
          </motion.ul>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg"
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
            className="mt-3 font-mono text-sm text-muted"
          >
            {site.location} · Mobilité : France
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 font-mono text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.8)] transition-transform hover:-translate-y-0.5"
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
            <a href={site.github} target="_blank" rel="noreferrer" className={ghost} aria-label="GitHub">
              <GithubIcon size={16} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className={ghost} aria-label="LinkedIn">
              <LinkedinIcon size={16} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a href={`mailto:${site.email}`} className={ghost} aria-label="Email">
              <Mail size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Email</span>
            </a>
          </motion.div>
        </div>

        <div className="relative">
          <PipelineCard />
          <p className="mt-3 text-center font-mono text-[11px] text-muted">
            Étapes réelles du pipeline de mon stage chez Amen Bank
          </p>
        </div>
      </div>
    </section>
  );
}
