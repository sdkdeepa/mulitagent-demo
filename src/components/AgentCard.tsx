'use client';

import { AgentState } from '@/types/agentTypes';

interface AgentCardProps {
  agent: AgentState;
  index: number;
  isLight?: boolean;
}

const STATUS_CONFIG = {
  idle: {
    border: 'border-zinc-700',
    borderLight: 'border-slate-200',
    header: 'bg-zinc-800/60',
    headerLight: 'bg-slate-100',
    dot: 'bg-zinc-600',
    dotLight: 'bg-slate-300',
    dotAnim: '',
    label: 'Waiting',
    labelColor: 'text-zinc-500',
    labelColorLight: 'text-slate-400',
  },
  running: {
    border: 'border-amber-500/70',
    borderLight: 'border-amber-400',
    header: 'bg-amber-950/40',
    headerLight: 'bg-amber-50',
    dot: 'bg-amber-400',
    dotLight: 'bg-amber-400',
    dotAnim: 'animate-pulse',
    label: 'Running',
    labelColor: 'text-amber-400',
    labelColorLight: 'text-amber-500',
  },
  done: {
    border: 'border-emerald-500/60',
    borderLight: 'border-emerald-400',
    header: 'bg-emerald-950/40',
    headerLight: 'bg-emerald-50',
    dot: 'bg-emerald-400',
    dotLight: 'bg-emerald-500',
    dotAnim: '',
    label: 'Done',
    labelColor: 'text-emerald-400',
    labelColorLight: 'text-emerald-600',
  },
  error: {
    border: 'border-red-500/60',
    borderLight: 'border-red-400',
    header: 'bg-red-950/40',
    headerLight: 'bg-red-50',
    dot: 'bg-red-400',
    dotLight: 'bg-red-500',
    dotAnim: '',
    label: 'Error',
    labelColor: 'text-red-400',
    labelColorLight: 'text-red-500',
  },
};

const PROVIDER_BADGE = {
  openai: {
    dark: 'bg-emerald-900/50 text-emerald-300 border-emerald-700/50',
    light: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    label: 'OpenAI',
  },
  anthropic: {
    dark: 'bg-orange-900/50 text-orange-300 border-orange-700/50',
    light: 'bg-orange-50 text-orange-700 border-orange-200',
    label: 'Anthropic',
  },
};

function ElapsedTime({ startTime, endTime, isLight }: { startTime?: number; endTime?: number; isLight?: boolean }) {
  if (!startTime) return null;
  const elapsed = ((endTime ?? Date.now()) - startTime) / 1000;
  return (
    <span className={`text-xs font-mono tabular-nums ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>
      {elapsed.toFixed(1)}s
    </span>
  );
}

function OutputRenderer({ text, isLight }: { text: string; isLight?: boolean }) {
  if (!text) return null;
  const lines = text.split('\n');
  return (
    <div className={`font-mono text-xs leading-relaxed space-y-0.5 ${isLight ? 'text-slate-600' : 'text-zinc-300'}`}>
      {lines.map((line, i) => {
        if (line.startsWith('### '))
          return <p key={i} className={`font-semibold mt-2 mb-0.5 text-sm ${isLight ? 'text-amber-600' : 'text-amber-300'}`}>{line.slice(4)}</p>;
        if (line.startsWith('## '))
          return <p key={i} className={`font-bold mt-3 mb-1 text-sm ${isLight ? 'text-amber-700' : 'text-amber-200'}`}>{line.slice(3)}</p>;
        if (line.startsWith('# '))
          return <p key={i} className={`font-bold mt-3 mb-1 text-base ${isLight ? 'text-zinc-800' : 'text-white'}`}>{line.slice(2)}</p>;
        if (line.startsWith('```'))
          return <p key={i} className={`text-xs ${isLight ? 'text-slate-400' : 'text-zinc-600'}`}>{line}</p>;
        if (line.startsWith('- ') || line.startsWith('* '))
          return (
            <p key={i} className={`pl-3 ${isLight ? 'text-slate-600' : 'text-zinc-300'}`}>
              <span className={`mr-1 ${isLight ? 'text-amber-500' : 'text-amber-500'}`}>›</span>
              {line.slice(2)}
            </p>
          );
        if (/^\d+\./.test(line))
          return (
            <p key={i} className={`pl-3 ${isLight ? 'text-slate-600' : 'text-zinc-300'}`}>
              <span className="text-amber-500 mr-1">{line.match(/^\d+/)?.[0]}.</span>
              {line.replace(/^\d+\./, '')}
            </p>
          );
        if (line === '') return <div key={i} className="h-1" />;
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className={isLight ? 'text-slate-600' : 'text-zinc-300'}>
            {parts.map((part, j) =>
              part.startsWith('**') && part.endsWith('**')
                ? <strong key={j} className={`font-semibold ${isLight ? 'text-zinc-800' : 'text-zinc-100'}`}>{part.slice(2, -2)}</strong>
                : part
            )}
          </p>
        );
      })}
    </div>
  );
}

export default function AgentCard({ agent, index, isLight }: AgentCardProps) {
  const cfg = STATUS_CONFIG[agent.status];
  const provider = PROVIDER_BADGE[agent.provider];
  const border = isLight ? cfg.borderLight : cfg.border;
  const header = isLight ? cfg.headerLight : cfg.header;
  const labelColor = isLight ? cfg.labelColorLight : cfg.labelColor;
  const dot = isLight ? cfg.dotLight : cfg.dot;

  return (
    <div className={`
      relative flex flex-col rounded-xl border ${border}
      ${isLight ? 'bg-white shadow-sm' : 'bg-zinc-900/80 backdrop-blur-sm'}
      overflow-hidden transition-all duration-500 ease-out
      ${agent.status === 'running' ? (isLight ? 'shadow-amber-100 shadow-md' : 'shadow-lg shadow-amber-900/20') : ''}
      ${agent.status === 'done' ? (isLight ? 'shadow-emerald-100 shadow-md' : 'shadow-lg shadow-emerald-900/10') : ''}
    `}>
      {agent.status === 'running' && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent animate-shimmer" />
      )}

      {/* Header */}
      <div className={`flex items-center justify-between px-4 py-3 ${header} border-b ${border}`}>
        <div className="flex items-center gap-3">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono border ${
            isLight ? 'bg-slate-100 border-slate-300 text-slate-500' : 'bg-zinc-800 border-zinc-600 text-zinc-400'
          }`}>
            {index + 1}
          </div>
          <div>
            <h3 className={`font-semibold text-sm tracking-tight ${isLight ? 'text-zinc-800' : 'text-white'}`}>
              {agent.name}
            </h3>
            <p className={`text-xs mt-0.5 ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>{agent.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ElapsedTime startTime={agent.startTime} endTime={agent.endTime} isLight={isLight} />
          <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium border ${
            isLight ? provider.light : provider.dark
          }`}>
            {provider.label}
          </span>
        </div>
      </div>

      {/* Model + status */}
      <div className={`flex items-center justify-between px-4 py-2 border-b ${
        isLight ? 'bg-slate-50 border-slate-100' : 'bg-zinc-950/40 border-zinc-800'
      }`}>
        <span className={`font-mono text-xs px-2 py-0.5 rounded ${
          isLight ? 'text-slate-400 bg-slate-100' : 'text-zinc-600 bg-zinc-800/60'
        }`}>
          {agent.model}
        </span>
        <div className="flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${dot} ${cfg.dotAnim}`} />
          <span className={`text-xs font-medium ${labelColor}`}>{cfg.label}</span>
        </div>
      </div>

      {/* Output */}
      <div className={`flex-1 min-h-[160px] max-h-[400px] overflow-y-auto p-4 scrollbar-thin scrollbar-track-zinc-900 scrollbar-thumb-zinc-700`}>
        {agent.status === 'idle' && (
          <div className={`flex items-center justify-center h-full text-sm font-mono ${isLight ? 'text-slate-300' : 'text-zinc-700'}`}>
            <span className="opacity-60">// awaiting pipeline trigger</span>
          </div>
        )}
        {agent.status === 'running' && !agent.output && (
          <div className="flex items-center gap-2 text-amber-400 text-sm font-mono">
            <span className="animate-pulse">▋</span>
            <span>Processing...</span>
          </div>
        )}
        {agent.output && <OutputRenderer text={agent.output} isLight={isLight} />}
        {agent.status === 'running' && agent.output && (
          <span className="inline-block w-2 h-4 bg-amber-400 animate-pulse ml-0.5 align-text-bottom" />
        )}
      </div>
    </div>
  );
}
