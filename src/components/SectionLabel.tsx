import Reveal from "./Reveal";

/** Titre de section : numéro + libellé, rendu comme un vrai <h2> pour la structure du document. */
export default function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <Reveal>
      <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-accent-2 sm:text-sm">
        <span aria-hidden="true">{n} · </span>
        {title}
      </h2>
    </Reveal>
  );
}
