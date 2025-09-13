export interface Model {
  id: string;
  name: string;
  path: string;
  size: string;
  ram: string;
}

export interface TerminalMessage {
  id: number;
  type: 'input' | 'output' | 'system' | 'error';
  text: string;
  data?: any;
}

export interface LLMStatus {
  model: Model | null;
  status: 'loading' | 'ready' | 'error' | 'stopped';
}

export type CommandResult = {
  ok: boolean;
  message: TerminalMessage;
  status?: LLMStatus;
};
