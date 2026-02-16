export type AgentStatus = 'idle' | 'running' | 'done' | 'error';

export type AgentRole = 'reader' | 'reviewer' | 'fixer';

export interface AgentState {
  id: AgentRole;
  name: string;
  provider: 'openai' | 'anthropic';
  model: string;
  description: string;
  status: AgentStatus;
  output: string;
  startTime?: number;
  endTime?: number;
}

export interface PipelineRequest {
  scenario: 'backend' | 'frontend';
}

export interface PipelineResponse {
  reader: string;
  reviewer: string;
  fixer: string;
}

export interface StreamChunk {
  agent: AgentRole;
  content: string;
  done: boolean;
  error?: string;
}
