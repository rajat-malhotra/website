import Image from "next/image";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="top" className="mx-auto w-full max-w-5xl px-6 pb-16 pt-16 sm:pt-24">
      <div className="flex flex-col-reverse items-start gap-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <p className="mb-4 font-mono text-sm text-accent">Hi, I&apos;m</p>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">{profile.name}</h1>
          <p className="mt-3 text-2xl text-muted sm:text-3xl">{profile.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#ask"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              Ask me anything
            </a>
            <a
              href={profile.cv}
              className="rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              Download CV
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              Contact
            </a>
          </div>
        </div>
        <div className="h-40 w-40 shrink-0 overflow-hidden rounded-full border border-border">
          <Image
            src="/photo.jpg"
            alt={profile.name}
            width={640}
            height={640}
            priority
            style={{ transformOrigin: "59% 61%" }}
            className="h-full w-full scale-[2.6] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
