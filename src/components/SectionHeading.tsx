import Reveal from "./Reveal";

/** En-tête de section : petit numéro + vrai titre <h2>. */
export default function SectionHeading({
  n,
  eyebrow,
  title,
  center = false,
}: {
  n: string;
  eyebrow: string;
  title: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : undefined}>
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-2 sm:text-sm">
        <span aria-hidden="true">{n} · </span>
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}
