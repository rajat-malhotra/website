import { Reveal } from "./reveal";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl px-6 py-20">
      <Reveal>
        <h2 className="mb-10 font-mono text-sm uppercase tracking-widest text-accent">{title}</h2>
        {children}
      </Reveal>
    </section>
  );
}
