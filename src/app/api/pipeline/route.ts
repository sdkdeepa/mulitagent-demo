import { NextRequest } from 'next/server';
import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { BACKEND_SCENARIO, FRONTEND_SCENARIO } from '@/lib/code_scenarios';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { scenario } = await req.json();
  const code = scenario === 'backend' ? BACKEND_SCENARIO : FRONTEND_SCENARIO;

  const encoder = new TextEncoder();
  const stream = new TransformStream();
  const writer = stream.writable.getWriter();

  const send = async (agent: string, content: string, done: boolean, error?: string) => {
    const chunk = JSON.stringify({ agent, content, done, error }) + '\n';
    await writer.write(encoder.encode(chunk));
  };

  (async () => {
    try {
      // ─── AGENT 1: Reader (OpenAI gpt-4o-mini) ───────────────────────────────
      await send('reader', '', false);

      const readerCompletion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        stream: true,
        messages: [
          {
            role: 'system',
            content:
              'You are a senior code reader. Analyze the provided code and give a concise structural summary. When identifying the language, be precise — if the code contains TypeScript-specific syntax such as type annotations, interfaces, generics, or .tsx/.ts file context, always identify it as TypeScript, NOT JavaScript. List the main functions/components, describe what the code does, and note its overall architecture. Be factual and organized. Use markdown with headers.',
          },
          {
            role: 'user',
            content: `Please read and summarize this code. Note: this is a TypeScript file.\n\n\`\`\`typescript\n${code}\n\`\`\``,
          },
        ],
      });

      let readerOutput = '';
      for await (const chunk of readerCompletion) {
        const delta = chunk.choices[0]?.delta?.content ?? '';
        if (delta) {
          readerOutput += delta;
          await send('reader', delta, false);
        }
      }
      await send('reader', '', true);

      // ─── AGENT 2: Reviewer (Claude Sonnet) ──────────────────────────────────
      await send('reviewer', '', false);

      const reviewerStream = await anthropic.messages.stream({
        model: 'claude-sonnet-4-5-20250929',
        max_tokens: 1024,
        system:
          'You are a pragmatic senior code reviewer focused on real, exploitable issues. Review the code for: (1) SQL injection, (2) authentication/authorization gaps, (3) hardcoded secrets, (4) algorithmic complexity problems (O(n²) or worse), (5) internationalization bugs (RTL layout, i18n), (6) accessibility violations (missing alt text, ARIA labels), (7) responsive design issues (fixed widths). Do NOT flag: React props as XSS (JSX is safe by default), missing type validation in TypeScript (types handle this), hypothetical CSRF on buttons with no onClick, or theoretical issues. Focus on bugs that would actually break in production. Cite line numbers. Organize by severity: Critical, High, Medium, Low. Use markdown.',
        messages: [
          {
            role: 'user',
            content: `## Code Summary from Reader Agent\n${readerOutput}\n\n## Original Code\n\`\`\`\n${code}\n\`\`\`\n\nPlease review this code thoroughly.`,
          },
        ],
      });

      let reviewerOutput = '';
      for await (const event of reviewerStream) {
        if (
          event.type === 'content_block_delta' &&
          event.delta.type === 'text_delta'
        ) {
          reviewerOutput += event.delta.text;
          await send('reviewer', event.delta.text, false);
        }
      }
      await send('reviewer', '', true);

      // ─── AGENT 3: Fixer (Claude Sonnet) ─────────────────────────────────────
      await send('fixer', '', false);

      const fixerStream = await anthropic.messages.stream({
        model: 'claude-sonnet-4-5-20250929',
        max_tokens: 2048,
        system:
          'You are an expert software engineer. Given the original code and a review of its issues, produce a fully corrected, production-ready version. Fix every identified issue. Add explanatory comments for each fix. Follow best practices for security, performance, and maintainability. Output the complete corrected code in a code block, followed by a brief "Changes Made" section summarizing what was fixed.',
        messages: [
          {
            role: 'user',
            content: `## Original Code\n\`\`\`\n${code}\n\`\`\`\n\n## Review Findings\n${reviewerOutput}\n\nPlease provide the fully corrected production-ready code.`,
          },
        ],
      });

      for await (const event of fixerStream) {
        if (
          event.type === 'content_block_delta' &&
          event.delta.type === 'text_delta'
        ) {
          await send('fixer', event.delta.text, false);
        }
      }
      await send('fixer', '', true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      await send('reader', '', true, message);
    } finally {
      await writer.close();
    }
  })();

  return new Response(stream.readable, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
      'Cache-Control': 'no-cache',
    },
  });
}