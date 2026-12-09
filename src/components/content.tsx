import { Section } from "./section";
import { education, experience, leadership, profile, skills, type Job } from "@/data/profile";

function Timeline({ items }: { items: Job[] }) {
  return (
    <ol className="space-y-8 border-l border-border pl-6">
      {items.map((j) => (
        <li key={j.title + j.period} className="relative">
          <span className="absolute -left-[29px] top-2 h-2 w-2 rounded-full bg-accent" />
          <p className="font-mono text-xs text-muted">{j.period}</p>
          <h4 className="mt-1 text-lg font-medium">{j.title}</h4>
          <p className="text-sm text-muted">{j.org}</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-border">
            {j.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {j.tech && (
            <p className="mt-3 flex flex-wrap gap-1.5">
              {j.tech.map((t) => (
                <span key={t} className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">
                  {t}
                </span>
              ))}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
        <div className="space-y-4 text-lg leading-relaxed text-muted">
          {profile.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="space-y-2 text-sm">
          {profile.focus.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {f}
            </li>
          ))}
          <li className="pt-3 text-muted">{profile.location}</li>
        </ul>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="grid gap-14 md:grid-cols-2">
        <div>
          <h3 className="mb-6 text-xl font-semibold">Work</h3>
          <Timeline items={experience} />
        </div>
        <div className="space-y-14">
          <div>
            <h3 className="mb-6 text-xl font-semibold">Leadership</h3>
            <Timeline items={leadership} />
          </div>
          <div>
            <h3 className="mb-6 text-xl font-semibold">Education</h3>
            <Timeline items={education.map((e) => ({ ...e, points: [e.note] }))} />
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-8">
        {Object.entries(skills).map(([group, list]) => (
          <div key={group}>
            <h3 className="mb-3 text-sm text-muted">{group}</h3>
            <div className="flex flex-wrap gap-2">
              {list.map((s) => (
                <span key={s} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
