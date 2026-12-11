import Window from "./Window";

const offers = [
  { title: "PFE DevOps / Cloud", where: "Tunis · Lac 2", tag: "nouveau", color: "text-accent-3 bg-accent-3/15" },
  { title: "PFE Développement full-stack", where: "Tunis · Centre urbain Nord", tag: "nouveau", color: "text-accent-3 bg-accent-3/15" },
  { title: "PFE Data Engineering", where: "Ariana · Technopole", tag: "il y a 2 j", color: "text-muted bg-white/[0.06]" },
  { title: "PFE IA générative", where: "Tunis · Les Berges du Lac", tag: "il y a 3 j", color: "text-muted bg-white/[0.06]" },
];

/** Tableau de bord de l'agrégateur d'offres (24 entreprises suivies). */
export default function AggregatorDashboard() {
  return (
    <Window title="localhost:3000/offres" kind="illustration">
      <div className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">Offres de stage</p>
            <p className="font-mono text-[11px] text-muted">
              24 entreprises suivies · scraping planifié
            </p>
          </div>
          <div className="flex gap-2 font-mono text-[10px]">
            <span className="rounded-full bg-accent/20 px-2.5 py-1 text-[#c4b5fd]">PFE</span>
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-muted">Tunis</span>
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-muted">Tech</span>
          </div>
        </div>
        <ul className="mt-4 divide-y divide-white/[0.06] rounded-xl border border-white/[0.07]">
          {offers.map((o) => (
            <li key={o.title} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-[12.5px] text-foreground/90">{o.title}</p>
                <p className="truncate font-mono text-[10.5px] text-muted">{o.where}</p>
              </div>
              <span className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${o.color}`}>
                {o.tag}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-[10.5px] text-muted">
          <span className="text-accent-3">●</span> Playwright · dernière collecte : 06:00
        </p>
      </div>
    </Window>
  );
}
