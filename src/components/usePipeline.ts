'use client';

import { useState, useCallback } from 'react';
import { AgentState, AgentRole } from '@/types/agentTypes';
import { INITIAL_AGENTS } from '@/lib/code_scenarios';

export function usePipeline() {
  const [agents, setAgents] = useState<AgentState[]>(INITIAL_AGENTS);
  const [isRunning, setIsRunning] = useState(false);
  const [scenario, setScenario] = useState<'backend' | 'frontend'>('backend');

  const updateAgent = useCallback(
    (id: AgentRole, updates: Partial<AgentState>) => {
      setAgents((prev) =>
        prev.map((a) => (a.id === id ? { ...a, ...updates } : a))
      );
    },
    []
  );

  const reset = useCallback(() => {
    setAgents(INITIAL_AGENTS.map((a) => ({ ...a, status: 'idle', output: '' })));
  }, []);

  const runPipeline = useCallback(async () => {
    reset();
    setIsRunning(true);

    try {
      const response = await fetch('/api/pipeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario }),
      });

      if (!response.ok || !response.body) {
        throw new Error('Pipeline request failed');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let currentAgent: AgentRole | null = null;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const chunk = JSON.parse(line);
            const agentId = chunk.agent as AgentRole;

            // Agent started
            if (agentId !== currentAgent) {
              if (currentAgent) {
                updateAgent(currentAgent, { status: 'done', endTime: Date.now() });
              }
              currentAgent = agentId;
              updateAgent(agentId, { status: 'running', startTime: Date.now() });
            }

            if (chunk.error) {
              updateAgent(agentId, { status: 'error', output: chunk.error });
              break;
            }

            if (chunk.content) {
              setAgents((prev) =>
                prev.map((a) =>
                  a.id === agentId
                    ? { ...a, output: a.output + chunk.content }
                    : a
                )
              );
            }

            if (chunk.done && currentAgent) {
              updateAgent(currentAgent, { status: 'done', endTime: Date.now() });
              currentAgent = null;
            }
          } catch {
            // skip malformed chunks
          }
        }
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      setAgents((prev) =>
        prev.map((a) =>
          a.status === 'running' ? { ...a, status: 'error', output: message } : a
        )
      );
    } finally {
      setIsRunning(false);
    }
  }, [scenario, reset, updateAgent]);

  return { agents, isRunning, scenario, setScenario, runPipeline, reset };
}
