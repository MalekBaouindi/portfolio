"use client";

import { motion, type Variants } from "framer-motion";

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.1, delay: i * 0.12, ease: "easeInOut" as const }, opacity: { duration: 0.3, delay: i * 0.12 } },
  }),
};

const frame = "rounded-xl border border-white/10 bg-white/[0.015] overflow-hidden";

/** Airlock — passerelle de sécurité : flux de requêtes filtré par un checkpoint. */
export function AirlockArt() {
  return (
    <div className={frame}>
      <motion.svg
        viewBox="0 0 280 150"
        className="h-36 w-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        <line x1="0" y1="75" x2="280" y2="75" stroke="currentColor" className="text-white/5" strokeWidth="1" />
        {/* source nodes */}
        {[32, 56, 80].map((y, i) => (
          <motion.circle key={y} cx="28" cy={y} r="4" fill="none" stroke="#5ec8ff" strokeWidth="1.4" variants={draw} custom={i} />
        ))}
        {[108, 118].map((y, i) => (
          <motion.circle key={y} cx="28" cy={y} r="4" fill="#ff5c5c" fillOpacity="0.15" stroke="#ff5c5c" strokeWidth="1.4" variants={draw} custom={i} />
        ))}
        {/* lines into gateway */}
        {[32, 56, 80, 108, 118].map((y, i) => (
          <motion.line key={y} x1="32" y1={y} x2="118" y2="75" stroke={y > 90 ? "#ff5c5c" : "#5ec8ff"} strokeOpacity="0.45" strokeWidth="1" variants={draw} custom={i * 0.4} />
        ))}
        {/* gateway */}
        <motion.rect x="118" y="45" width="44" height="60" rx="6" fill="none" stroke="#39ff9d" strokeWidth="1.6" variants={draw} custom={2} />
        <motion.path d="M130 60 h20 M130 70 h20 M130 80 h12 M130 90 h20" stroke="#39ff9d" strokeOpacity="0.7" strokeWidth="1.4" variants={draw} custom={2.4} />
        {/* lines out, only clean ones pass */}
        {[52, 75, 98].map((y, i) => (
          <motion.line key={y} x1="162" y1="75" x2="250" y2={y} stroke="#39ff9d" strokeOpacity="0.5" strokeWidth="1" variants={draw} custom={3 + i * 0.3} />
        ))}
        {[52, 75, 98].map((y, i) => (
          <motion.circle key={y} cx="252" cy={y} r="4" fill="none" stroke="#39ff9d" strokeWidth="1.4" variants={draw} custom={3.4 + i * 0.3} />
        ))}
        {/* blocked mark */}
        <motion.path d="M100 112 L112 124 M112 112 L100 124" stroke="#ff5c5c" strokeWidth="1.6" variants={draw} custom={4.2} />
      </motion.svg>
    </div>
  );
}

/** ArcTic — cloud privé : socle IaaS, orchestration, couches SaaS empilées. */
export function ArcticArt() {
  return (
    <div className={frame}>
      <motion.svg
        viewBox="0 0 280 150"
        className="h-36 w-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {[108, 78, 48].map((y, i) => (
          <motion.rect key={y} x={60 - i * 6} y={y} width={160 + i * 12} height="22" rx="5" fill="none" stroke={i === 0 ? "#5ec8ff" : i === 1 ? "#39ff9d" : "#e6f1ec"} strokeOpacity={i === 2 ? 0.8 : 0.9} strokeWidth="1.5" variants={draw} custom={i} />
        ))}
        {[0, 1, 2].map((i) => (
          <motion.text key={i} x={70} y={108 - i * 30 + 15} fontSize="8.5" fill="currentColor" className="text-foreground/50 font-mono" variants={draw} custom={i + 0.2}>
            {["IaaS — OpenStack", "Orchestration — Kubernetes", "SaaS — Incubator"][i]}
          </motion.text>
        ))}
        {/* chatbot node floating above, wired to the stack */}
        <motion.circle cx="230" cy="36" r="14" fill="none" stroke="#39ff9d" strokeWidth="1.5" variants={draw} custom={3} />
        <motion.path d="M224 36 h12 M230 30 v12" stroke="#39ff9d" strokeWidth="1.3" variants={draw} custom={3.2} />
        <motion.path d="M216 44 C205 55, 200 60, 195 66" stroke="#39ff9d" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 3" variants={draw} custom={3.4} />
      </motion.svg>
    </div>
  );
}

/** FrameRAG — comparateur : trois frameworks, un graphe de connaissances partagé. */
export function FrameRagArt() {
  const names = ["LangChain", "LlamaIndex", "Haystack"];
  const centers: [number, number][] = [[90, 46], [60, 108], [150, 112]];
  return (
    <div className={frame}>
      <motion.svg
        viewBox="0 0 280 150"
        className="h-36 w-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {centers.map(([x, y], i) => (
          <motion.g key={i}>
            <motion.circle cx={x} cy={y} r="30" fill="none" stroke="#5ec8ff" strokeOpacity="0.55" strokeWidth="1.2" variants={draw} custom={i} />
            <motion.text x={x} y={y + 3} textAnchor="middle" fontSize="8" fill="currentColor" className="text-foreground/60 font-mono" variants={draw} custom={i + 0.3}>
              {names[i]}
            </motion.text>
          </motion.g>
        ))}
        {/* shared knowledge graph on the right */}
        {[[210, 40], [245, 55], [225, 85], [255, 100], [215, 115]].map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r="3.2" fill="#39ff9d" variants={draw} custom={3 + i * 0.15} />
        ))}
        {[[210, 40, 245, 55], [245, 55, 225, 85], [225, 85, 255, 100], [225, 85, 215, 115], [245, 55, 255, 100]].map(([x1, y1, x2, y2], i) => (
          <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#39ff9d" strokeOpacity="0.45" strokeWidth="1" variants={draw} custom={3.3 + i * 0.1} />
        ))}
        <motion.path d="M118 70 C150 75, 175 75, 198 72" stroke="currentColor" className="text-foreground/30" strokeDasharray="2 4" strokeWidth="1" variants={draw} custom={4.2} />
      </motion.svg>
    </div>
  );
}

/** Agrégateur — scraping planifié de 24 entreprises vers une liste consolidée. */
export function AggregatorArt() {
  const sources = [20, 44, 68, 92, 116];
  return (
    <div className={frame}>
      <motion.svg
        viewBox="0 0 280 150"
        className="h-36 w-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {sources.map((y, i) => (
          <motion.g key={y}>
            <motion.rect x="18" y={y} width="20" height="14" rx="2" fill="none" stroke="#5ec8ff" strokeOpacity="0.6" strokeWidth="1.2" variants={draw} custom={i * 0.15} />
            <motion.line x1="38" y1={y + 7} x2="128" y2="75" stroke="#5ec8ff" strokeOpacity="0.35" strokeWidth="1" variants={draw} custom={i * 0.15 + 0.3} />
          </motion.g>
        ))}
        {/* scheduler / crawler node */}
        <motion.circle cx="150" cy="75" r="22" fill="none" stroke="#39ff9d" strokeWidth="1.6" variants={draw} custom={1.2} />
        <motion.path d="M150 63 v12 l9 6" stroke="#39ff9d" strokeWidth="1.4" variants={draw} custom={1.5} />
        {/* output list */}
        {[48, 66, 84, 102].map((y, i) => (
          <motion.g key={y}>
            <motion.line x1="172" y1="75" x2="212" y2={y + 6} stroke="#39ff9d" strokeOpacity="0.45" strokeWidth="1" variants={draw} custom={1.8 + i * 0.12} />
            <motion.rect x="214" y={y} width="48" height="12" rx="2" fill="none" stroke="currentColor" className="text-foreground/50" strokeWidth="1.1" variants={draw} custom={2 + i * 0.12} />
          </motion.g>
        ))}
      </motion.svg>
    </div>
  );
}
