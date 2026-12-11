import type { ReactNode } from "react";

/**
 * Cadre de fenêtre (navigateur ou terminal) autour d'un visuel de projet.
 * `kind` affiche une étiquette honnête : capture réelle ou illustration.
 */
export default function Window({
  title,
  kind,
  children,
  className = "",
}: {
  title: string;
  kind: "capture" | "illustration";
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d1a] shadow-[0_30px_80px_-30px_rgba(139,92,246,0.45)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-white/[0.07] bg-white/[0.03] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <p className="min-w-0 flex-1 truncate text-center font-mono text-[11px] text-muted">
          {title}
        </p>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
            kind === "capture"
              ? "bg-accent-3/15 text-accent-3"
              : "bg-white/[0.06] text-muted"
          }`}
        >
          {kind === "capture" ? "capture réelle" : "illustration"}
        </span>
      </div>
      <div className="relative">{children}</div>
    </figure>
  );
}
