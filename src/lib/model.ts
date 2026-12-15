import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";
import { google } from "@ai-sdk/google";

// Choose the provider with AI_PROVIDER=openai|anthropic|google; AI_MODEL optionally overrides the model.
const defaults = {
  openai: "gpt-4o-mini",
  anthropic: "claude-3-5-haiku-latest",
  google: "gemini-3.5-flash-lite",
} as const;

type Provider = keyof typeof defaults;

function provider(): Provider {
  const p = process.env.AI_PROVIDER ?? "google";
  if (!(p in defaults)) throw new Error(`Unknown AI_PROVIDER: ${p}`);
  return p as Provider;
}

export function getModel() {
  const p = provider();
  const id = process.env.AI_MODEL ?? defaults[p];
  if (p === "openai") return openai(id);
  if (p === "anthropic") return anthropic(id);
  return google(id);
}

export function isConfigured() {
  const key = {
    openai: process.env.OPENAI_API_KEY,
    anthropic: process.env.ANTHROPIC_API_KEY,
    google: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
  }[provider()];
  return Boolean(key);
}
