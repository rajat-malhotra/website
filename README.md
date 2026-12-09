# Portfolio

Personal site for Rajat Malhotra: Next.js, TypeScript and Tailwind, with an "ask me anything" assistant grounded in my profile and GitHub repos.

## Develop

```bash
npm install
cp .env.example .env.local   # add your keys
npm run dev                  # http://localhost:3000
```

## Configure

| Variable | Purpose |
| --- | --- |
| `AI_PROVIDER`, `AI_MODEL` | `openai`, `anthropic` or `google` (default), and an optional model override |
| `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` / `GOOGLE_GENERATIVE_AI_API_KEY` | Key for the chosen provider |
| `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` | Contact form email delivery |
| `GITHUB_TOKEN` | Optional, raises the GitHub API rate limit |

Profile content lives in `src/data/profile.ts`.

## Deploy

Import the repo in Vercel, add the environment variables above, then attach the domain.
