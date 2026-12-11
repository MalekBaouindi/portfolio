"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

/**
 * Étapes réelles du Jenkinsfile public (github.com/MalekBaouindi/devsecops-banking-pipeline),
 * regroupées. Les chiffres du pied viennent du CV (121 builds, 0 vuln. prod, 3/3 signées).
 */
const stages: [string, string][] = [
  ["Checkout", "git"],
  ["Secrets scan", "Gitleaks"],
  ["Dockerfile lint", "Hadolint"],
  ["Dependency audit", "OWASP DC · npm · pip-audit"],
  ["SAST", "Semgrep"],
  ["Tests", "backend · frontend · model"],
  ["Quality Gate", "SonarQube"],
  ["Build & Push", "Harbor"],
  ["Image scan", "Trivy"],
  ["Sign & verify", "Cosign"],
  ["DAST", "OWASP ZAP"],
  ["Deploy", "rollback auto"],
];

export default function PipelineCard() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="card-glow relative overflow-hidden rounded-2xl shadow-[0_40px_100px_-40px_rgba(139,92,246,0.7)]"
      aria-label="Pipeline CI/CD DevSecOps du stage Amen Bank"
    >
      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent-3" aria-hidden="true" />
          <p className="font-mono text-[11px] text-foreground/80">
            jenkins / devsecops-banking-pipeline
          </p>
        </div>
        <span className="rounded-full bg-accent-3/15 px-2 py-0.5 font-mono text-[10px] text-accent-3">
          SUCCESS
        </span>
      </div>

      <ol className="space-y-1 p-3">
        {stages.map(([name, tool], i) => (
          <motion.li
            key={name}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.6 + i * 0.12 }}
            className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-white/[0.03]"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.75 + i * 0.12 }}
              className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-3/15 text-accent-3"
              aria-hidden="true"
            >
              <Check size={12} strokeWidth={3} />
            </motion.span>
            <span className="flex-1 text-[13px] text-foreground/90">{name}</span>
            <span className="hidden font-mono text-[10.5px] text-muted sm:inline">{tool}</span>
          </motion.li>
        ))}
      </ol>

      <div className="grid grid-cols-3 border-t border-white/[0.07] font-mono">
        {[
          ["121", "builds"],
          ["0", "vuln. prod"],
          ["3/3", "images signées"],
        ].map(([k, v]) => (
          <div key={v} className="px-4 py-3 text-center [&:not(:last-child)]:border-r [&:not(:last-child)]:border-white/[0.07]">
            <p className="text-lg font-bold text-gradient">{k}</p>
            <p className="text-[10px] text-muted">{v}</p>
          </div>
        ))}
      </div>
    </motion.figure>
  );
}
