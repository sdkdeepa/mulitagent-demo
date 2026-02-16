# Code Review? Claude and ChatGPT Got Your Back! 🤖

> **The DevRel Show — Episode 45**  
> *No Python! Build a multi-agent AI pipeline in TypeScript.*

A live demo of a sequential multi-agent code review pipeline built with **Next.js 15**, **TypeScript**, **OpenAI**, and **Anthropic Claude** — all in one project, no separate backend needed.

---

## 🏗️ Architecture

```
User Input (scenario)
      │
      ▼
┌─────────────────────────────────────────────┐
│           Next.js API Route                  │
│         /api/pipeline/route.ts               │
│                                              │
│  Agent 1: Reader  ──► OpenAI gpt-4o-mini    │
│      │                                       │
│      ▼                                       │
│  Agent 2: Reviewer ─► Claude Sonnet         │
│      │                                       │
│      ▼                                       │
│  Agent 3: Fixer   ──► Claude Sonnet         │
└─────────────────────────────────────────────┘
      │
      ▼
  Streaming UI (NDJSON)
```

### Agents

| # | Agent | Provider | Model | Role |
|---|-------|----------|-------|------|
| 1 | **Reader** | OpenAI | gpt-4o-mini | Reads code, summarizes structure |
| 2 | **Reviewer** | Anthropic | claude-sonnet-4-5-20250929 | Finds bugs, security issues, performance problems |
| 3 | **Fixer** | Anthropic | claude-sonnet-4-5-20250929 | Produces corrected production-ready code |

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up API keys

```bash
cp .env.example .env.local
```

Edit `.env.local` with your real keys:

```env
ANTHROPIC_API_KEY=your_anthropic_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
```

> 🔒 **Security**: `.env.local` is blocked by `.gitignore` — keys never leave your machine.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎭 Demo Scenarios

### 🔒 Backend Security (Node.js Express)
Intentional bugs included:
- SQL injection vulnerabilities in 2 routes
- Hardcoded credentials and exposed API secrets
- No authentication middleware
- O(n³) nested loop performance disaster
- Plain-text password storage

### 🌍 Frontend RTL / UI (React Component)
Intentional bugs included:
- Fixed pixel widths that break RTL layouts
- `text-align: left` instead of logical `text-align: start`
- `margin-left` instead of `margin-inline-start`
- Missing `alt` text on images
- No currency formatting / i18n
- Fixed-width button that breaks in Arabic text

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── pipeline/
│   │       └── route.ts        ← Pipeline orchestrator (OpenAI + Claude)
│   ├── page.tsx                ← Main UI
│   ├── layout.tsx              ← Root layout + fonts
│   └── globals.css             ← Tailwind + custom styles
├── components/
│   ├── AgentCard.tsx           ← Agent card with status animations
│   └── usePipeline.ts          ← Pipeline state hook (streaming NDJSON)
├── lib/
│   └── agents.ts               ← Agent definitions + sample code scenarios
└── types/
    └── agent.ts                ← TypeScript interfaces
```

---

## 🔧 Tech Stack

- **Next.js 15** — App Router, API Routes
- **TypeScript** — End-to-end type safety
- **Tailwind CSS** — Utility-first styling
- **OpenAI SDK** — gpt-4o-mini for Reader agent
- **Anthropic SDK** — Claude Sonnet for Reviewer + Fixer
- **Streaming** — NDJSON via `TransformStream` / `ReadableStream`

---

## 🌊 Streaming Architecture

The API route uses `TransformStream` to stream NDJSON line-by-line as each agent produces output. The React hook reads the stream incrementally and updates the UI in real-time:

```
POST /api/pipeline
    │
    │  {"agent":"reader","content":"## Summary...","done":false}
    │  {"agent":"reader","content":"","done":true}
    │  {"agent":"reviewer","content":"### Critical...","done":false}
    │  ...
    ▼
usePipeline hook → setAgents state updates → React re-renders
```

---

## 🔐 API Key Security

API keys are **server-side only**:
- Stored in `.env.local` (git-ignored)  
- Only accessed in `src/app/api/pipeline/route.ts`
- Never exposed to the browser
- The `NEXT_PUBLIC_` prefix is intentionally **not** used

---

## 📦 Deploy to Vercel

```bash
npx vercel deploy
```

Set environment variables in the Vercel dashboard:
- `ANTHROPIC_API_KEY`
- `OPENAI_API_KEY`

---

## 🎤 Talk Info

**"Code Review? Claude and ChatGPT Got Your Back!"**  
The DevRel Show — Episode 45  
*10-minute live demo*
