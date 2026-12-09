const links = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export function Nav({ children }: { children?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-background via-background/95 to-transparent">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-sm font-semibold">
          welcome to my life<span className="animate-pulse text-accent">_</span>
        </a>
        <ul className="hidden gap-5 text-sm text-muted sm:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="transition-colors hover:text-foreground">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {children}
    </header>
  );
}
