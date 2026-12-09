"use client";

import { useState } from "react";
import { Section } from "./section";
import { profile } from "@/data/profile";

const field =
  "w-full rounded-lg bg-card px-4 py-2.5 text-sm outline-none ring-1 ring-border focus:ring-accent";

export function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    }).catch(() => null);
    if (res?.ok) {
      form.reset();
      setState("sent");
    } else {
      setMsg((await res?.json().catch(() => null))?.error ?? "Something went wrong.");
      setState("error");
    }
  }

  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4 text-muted">
          <p className="text-lg">Have a role, project or question in mind? Send me a message.</p>
          <p>
            <a className="text-accent" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-foreground">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <input name="name" required maxLength={100} placeholder="Name" aria-label="Name" className={field} />
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            placeholder="Email"
            aria-label="Email"
            className={field}
          />
          <textarea
            name="message"
            required
            minLength={5}
            maxLength={4000}
            rows={5}
            placeholder="Message"
            aria-label="Message"
            className={field}
          />
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <button
            disabled={state === "sending"}
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-black disabled:opacity-50"
          >
            {state === "sending" ? "Sending…" : "Send message"}
          </button>
          <p aria-live="polite" className="text-sm">
            {state === "sent" && <span className="text-accent">Thanks! I&apos;ll get back to you soon.</span>}
            {state === "error" && <span className="text-red-400">{msg}</span>}
          </p>
        </form>
      </div>
    </Section>
  );
}
