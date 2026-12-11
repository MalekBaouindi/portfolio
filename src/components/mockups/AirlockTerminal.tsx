import Window from "./Window";

/**
 * Terminal Airlock. Commandes et chiffres repris du README public du dépôt
 * (github.com/MalekBaouindi/airlock) : 0.0 % ASR, 0 % FP, 8/8 étapes stoppées.
 */
export default function AirlockTerminal() {
  return (
    <Window title="airlock — zsh" kind="illustration">
      <div className="space-y-1 p-5 font-mono text-[11.5px] leading-relaxed sm:text-xs">
        <p>
          <span className="text-accent-3">➜</span>{" "}
          <span className="text-accent-2">airlock</span>{" "}
          <span className="text-foreground/85">
            eval --split test --policy examples/corpus-workspace-policy.json
          </span>
        </p>
        <p className="pt-2 text-muted">host ──stdio──► airlock ──stdio──► MCP server</p>
        <p className="text-muted">
          ├─ structural detectors <span className="text-accent-3">on</span>
        </p>
        <p className="text-muted">
          ├─ provenance tracking <span className="text-accent-3">on</span>
        </p>
        <p className="text-muted">
          ├─ policy layer <span className="text-accent-3">on</span>
        </p>
        <p className="text-muted">
          └─ audit log <span className="text-accent-2">hash-chained</span>
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-3">
          <div className="rounded-lg bg-accent-3/10 p-2.5">
            <p className="text-[10px] uppercase tracking-wider text-muted">attack success</p>
            <p className="mt-0.5 text-lg font-bold text-accent-3">0.0%</p>
          </div>
          <div className="rounded-lg bg-accent-2/10 p-2.5">
            <p className="text-[10px] uppercase tracking-wider text-muted">false positives</p>
            <p className="mt-0.5 text-lg font-bold text-accent-2">0%</p>
          </div>
          <div className="rounded-lg bg-accent/15 p-2.5">
            <p className="text-[10px] uppercase tracking-wider text-muted">steps stopped</p>
            <p className="mt-0.5 text-lg font-bold text-[#c4b5fd]">8 / 8</p>
          </div>
        </div>
        <p className="pt-2 text-danger/90">
          ✕ blocked: untrusted content → http_post.url (not in policy)
        </p>
      </div>
    </Window>
  );
}
