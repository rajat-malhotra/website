import { Section } from "./section";
import { getRepos } from "@/lib/github";
import { profile } from "@/data/profile";

export async function Projects() {
  const repos = await getRepos(9);
  return (
    <Section id="projects" title="Projects">
      {repos.length === 0 ? (
        <p className="text-muted">
          Projects load live from GitHub. See them at{" "}
          <a className="text-accent underline" href={`https://github.com/${profile.github}`}>
            github.com/{profile.github}
          </a>
          .
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r) => (
            <a
              key={r.name}
              href={r.homepage || r.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent"
            >
              <h3 className="font-medium group-hover:text-accent">{r.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {r.description ?? "No description yet."}
              </p>
              <div className="mt-4 flex items-center gap-3 font-mono text-xs text-muted">
                {r.language && <span>{r.language}</span>}
                {r.stars > 0 && <span>★ {r.stars}</span>}
              </div>
            </a>
          ))}
        </div>
      )}
    </Section>
  );
}
