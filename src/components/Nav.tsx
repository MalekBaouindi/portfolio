"use client";

const links = [
  { href: "#about", label: "Profil" },
  { href: "#experience", label: "Expérience" },
  { href: "#projects", label: "Projets" },
  { href: "#skills", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-white/5 bg-[#05070a]/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 font-mono text-xs sm:text-sm">
        <a href="#top" className="text-accent tracking-widest">
          MB<span className="text-foreground/40">_</span>
        </a>
        <ul className="flex gap-4 sm:gap-6 text-foreground/60">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="transition-colors hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
