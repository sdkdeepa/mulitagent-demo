'use client';

import { useState } from 'react';
import AgentCard from '@/components/AgentCard';
import { usePipeline } from '@/components/usePipeline';
import UIPreview from '@/components/UIPreview';
import { useTheme } from '@/components/ThemeProvider';
import { BACKEND_SCENARIO, FRONTEND_SCENARIO } from '@/lib/code_scenarios';

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="
        flex items-center justify-center w-8 h-8 rounded-lg
        border border-zinc-700 dark:border-zinc-700
        bg-zinc-800 dark:bg-zinc-800
        light:bg-white light:border-slate-200
        hover:border-zinc-500 dark:hover:border-zinc-500
        light:hover:border-slate-300
        text-zinc-400 dark:text-zinc-400 light:text-zinc-500
        hover:text-zinc-200 dark:hover:text-zinc-200
        light:hover:text-zinc-700
        transition-all duration-200
      "
    >
      <span className="text-sm leading-none">
        {theme === 'dark' ? '☀️' : '🌙'}
      </span>
    </button>
  );
}

function CodePreview({ code, label }: { code: string; label: string }) {
  return (
    <div className="rounded-lg border border-zinc-700 dark:border-zinc-700 light:border-slate-200 bg-zinc-950 dark:bg-zinc-950 light:bg-slate-900 overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 bg-zinc-800/60 dark:bg-zinc-800/60 light:bg-slate-800 border-b border-zinc-700 dark:border-zinc-700 light:border-slate-700">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
        </div>
        <span className="text-xs text-zinc-400 font-mono ml-1">{label}</span>
      </div>
      <pre className="text-xs font-mono text-zinc-400 p-3 overflow-auto max-h-[240px] leading-relaxed scrollbar-thin scrollbar-track-zinc-900 scrollbar-thumb-zinc-700">
        {code}
      </pre>
    </div>
  );
}

export default function Home() {
  const { agents, isRunning, scenario, setScenario, runPipeline, reset } = usePipeline();
  const [showCode, setShowCode] = useState(false);
  const { theme } = useTheme();

  const currentCode = scenario === 'backend' ? BACKEND_SCENARIO : FRONTEND_SCENARIO;
  const codeLabel = scenario === 'backend'
    ? 'server.js — Node.js Express API'
    : 'ProductCard.tsx — React Component';

  const completedAgents = agents.filter((a) => a.status === 'done').length;
  const hasResults = completedAgents > 0;

  const isLight = theme === 'light';

  return (
    <main className={`min-h-screen flex flex-col transition-colors duration-200 ${
      isLight ? 'bg-slate-50 text-zinc-900' : 'bg-zinc-950 text-white'
    }`}>

      {/* ── Header ── */}
      <header className={`border-b sticky top-0 z-10 backdrop-blur-sm transition-colors duration-200 ${
        isLight
          ? 'border-slate-200 bg-white/80'
          : 'border-zinc-800 bg-zinc-900/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className={`font-mono text-xs ${isLight ? 'text-slate-500' : 'text-zinc-500'}`}>
              multi-agent-pipeline
              <span className={`mx-1 ${isLight ? 'text-slate-300' : 'text-zinc-700'}`}>›</span>
              src/app/api/pipeline/route.ts
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-mono px-2 py-1 rounded border ${
              isLight
                ? 'text-slate-500 bg-slate-100 border-slate-200'
                : 'text-zinc-500 bg-zinc-800 border-zinc-700'
            }`}>TypeScript</span>
            <span className={`text-xs font-mono px-2 py-1 rounded border ${
              isLight
                ? 'text-slate-500 bg-slate-100 border-slate-200'
                : 'text-zinc-500 bg-zinc-800 border-zinc-700'
            }`}>Next.js 15</span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 flex flex-col gap-8">

        {/* ── Hero ── */}
        <div className="text-center space-y-3">
          <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-mono mb-2 border ${
            isLight
              ? 'bg-slate-100 border-slate-200 text-slate-500'
              : 'bg-zinc-800/60 border-zinc-700 text-zinc-400'
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            The DevRel Show — Episode 45
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Code Review?{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
              Claude
            </span>{' '}
            and{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              ChatGPT
            </span>{' '}
            Got Your Back!
          </h1>
          <p className={`text-lg font-light ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>
            No Python! Build a multi-agent AI pipeline in TypeScript.
          </p>
        </div>

        {/* ── Controls ── */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          {/* Scenario switcher */}
          <div className={`flex rounded-lg border overflow-hidden p-1 gap-1 ${
            isLight ? 'border-slate-200 bg-slate-100' : 'border-zinc-700 bg-zinc-900'
          }`}>
            {(['backend', 'frontend'] as const).map((s) => (
              <button
                key={s}
                onClick={() => { setScenario(s); reset(); }}
                disabled={isRunning}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
                  scenario === s
                    ? isLight ? 'bg-white text-zinc-800 shadow-sm border border-slate-200' : 'bg-zinc-700 text-white shadow-sm'
                    : isLight ? 'text-slate-500 hover:text-zinc-700' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {s === 'backend' ? '🔒 Backend Security' : '🌍 Frontend RTL / UI'}
              </button>
            ))}
          </div>

          {/* Preview code toggle */}
          <button
            onClick={() => setShowCode(!showCode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm transition-colors ${
              isLight
                ? 'border-slate-200 text-slate-500 hover:text-zinc-700 hover:border-slate-300 bg-white'
                : 'border-zinc-700 text-zinc-400 hover:text-zinc-200 hover:border-zinc-500'
            }`}
          >
            <span className="font-mono">{showCode ? '−' : '+'}</span>
            {showCode ? 'Hide' : 'Preview'} Code
          </button>

          {/* Run button */}
          <button
            onClick={runPipeline}
            disabled={isRunning}
            className={`relative flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 overflow-hidden ${
              isRunning
                ? isLight ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-zinc-700 text-zinc-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white shadow-lg shadow-orange-900/30 hover:shadow-orange-800/40'
            }`}
          >
            {isRunning ? (
              <>
                <span className={`w-3.5 h-3.5 border-2 rounded-full animate-spin ${
                  isLight ? 'border-slate-300 border-t-slate-500' : 'border-zinc-500 border-t-zinc-300'
                }`} />
                Pipeline Running…
              </>
            ) : (
              <><span>▶</span> Run Pipeline</>
            )}
          </button>
        </div>

        {/* ── Progress bar ── */}
        {(isRunning || hasResults) && (
          <div className={`flex items-center gap-3 border rounded-lg px-4 py-2.5 ${
            isLight ? 'bg-white border-slate-200' : 'bg-zinc-900/50 border-zinc-800'
          }`}>
            <span className={`text-xs font-mono whitespace-nowrap ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>
              Pipeline progress
            </span>
            <div className={`flex-1 h-1.5 rounded-full overflow-hidden ${isLight ? 'bg-slate-200' : 'bg-zinc-800'}`}>
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${(completedAgents / 3) * 100}%` }}
              />
            </div>
            <span className={`text-xs font-mono tabular-nums whitespace-nowrap ${isLight ? 'text-slate-500' : 'text-zinc-400'}`}>
              {completedAgents}/3 agents
            </span>
          </div>
        )}

        {/* ── Code preview ── */}
        {showCode && <CodePreview code={currentCode} label={codeLabel} />}

        {/* ── Agent Cards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {agents.map((agent, i) => (
            <AgentCard key={agent.id} agent={agent} index={i} isLight={isLight} />
          ))}
        </div>

        {/* ── UI Preview (frontend only, after pipeline) ── */}
        {scenario === 'frontend' && completedAgents === 3 && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className={`h-px flex-1 ${isLight ? 'bg-slate-200' : 'bg-zinc-800'}`} />
              <span className={`text-xs font-mono uppercase tracking-wider px-2 ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>
                Visual Bug Preview
              </span>
              <div className={`h-px flex-1 ${isLight ? 'bg-slate-200' : 'bg-zinc-800'}`} />
            </div>
            <UIPreview isLight={isLight} />
          </div>
        )}
      </div>

      {/* ── Footer Telemetry ── */}
      <footer className={`border-t backdrop-blur-sm mt-auto transition-colors duration-200 ${
        isLight ? 'border-slate-200 bg-white/80' : 'border-zinc-800 bg-zinc-900/60'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className={`flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>
            {[
              ['Agents', '3 sequential'],
              null,
            ].filter(Boolean)}
            <div className="flex items-center gap-1.5">
              <span className={isLight ? 'text-slate-400' : 'text-zinc-600'}>Agents</span>
              <span className={isLight ? 'text-slate-700' : 'text-zinc-300'}>3 sequential</span>
            </div>
            <span className={isLight ? 'text-slate-300' : 'text-zinc-700'}>·</span>
            <div className="flex items-center gap-1.5">
              <span className={isLight ? 'text-slate-400' : 'text-zinc-600'}>Providers</span>
              <span className="text-emerald-500">OpenAI</span>
              <span className={isLight ? 'text-slate-300' : 'text-zinc-600'}>+</span>
              <span className="text-orange-400">Anthropic</span>
            </div>
            <span className={isLight ? 'text-slate-300' : 'text-zinc-700'}>·</span>
            <div className="flex items-center gap-1.5">
              <span className={isLight ? 'text-slate-400' : 'text-zinc-600'}>Pattern</span>
              <span className={isLight ? 'text-slate-700' : 'text-zinc-300'}>Read → Review → Fix</span>
            </div>
            <span className={isLight ? 'text-slate-300' : 'text-zinc-700'}>·</span>
            <div className="flex items-center gap-1.5">
              <span className={isLight ? 'text-slate-400' : 'text-zinc-600'}>Keys</span>
              <span className={isLight ? 'text-slate-700' : 'text-zinc-300'}>Server-side only (.env.local)</span>
            </div>
            <span className={isLight ? 'text-slate-300' : 'text-zinc-700'}>·</span>
            <div className="flex items-center gap-1.5">
              <span className={isLight ? 'text-slate-400' : 'text-zinc-600'}>Stack</span>
              <span className={isLight ? 'text-slate-700' : 'text-zinc-300'}>Next.js 15 · TypeScript · Tailwind</span>
            </div>
            <span className={isLight ? 'text-slate-300' : 'text-zinc-700'}>·</span>
            <div className="flex items-center gap-1.5">
              <span className={isLight ? 'text-slate-400' : 'text-zinc-600'}>Status</span>
              {isRunning ? (
                <><span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" /><span className="text-amber-500">running</span></>
              ) : completedAgents === 3 ? (
                <><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /><span className="text-emerald-500">complete</span></>
              ) : (
                <><span className={`w-1.5 h-1.5 rounded-full ${isLight ? 'bg-slate-300' : 'bg-zinc-600'}`} /><span className={isLight ? 'text-slate-400' : 'text-zinc-500'}>idle</span></>
              )}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
