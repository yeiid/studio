'use server';

import { processCommandsWithLLM } from '@/ai/flows/process-commands-with-llm';
import { availableModels, defaultModel } from '@/data/models';
import type { CommandResult, LLMStatus, Model, TerminalMessage } from '@/lib/types';

let currentStatus: LLMStatus = {
  model: defaultModel,
  status: 'ready',
};

function findModelByPath(path: string): Model | undefined {
  const modelName = path.split('/').pop();
  return availableModels.find(m => m.path.endsWith(path) || m.name === modelName);
}

export async function processCommand(command: string): Promise<CommandResult> {
  const trimmedCommand = command.trim();
  const timestamp = Date.now();

  if (trimmedCommand.startsWith(':')) {
    try {
      const result = await processCommandsWithLLM({ command: trimmedCommand });
      
      let messageText = '';
      let newStatus = { ...currentStatus };
      let ok = true;

      switch (result.action) {
        case 'reload':
          if (result.modelPath) {
            const newModel = findModelByPath(result.modelPath);
            if (newModel) {
              newStatus = { model: newModel, status: 'ready' };
              messageText = `Model reloaded successfully to: ${newModel.name}`;
            } else {
              ok = false;
              messageText = `Error: Model not found at path: ${result.modelPath}`;
            }
          } else {
            ok = false;
            messageText = 'Error: reload command requires a model path.';
          }
          break;
        case 'status':
          const statusText = result.status || (currentStatus.model
            ? `Model: ${currentStatus.model.name}\nStatus: ${currentStatus.status}`
            : 'No model loaded. Status: stopped');
          messageText = `LLM Status:\n${statusText}`;
          break;
        case 'list':
          messageText = 'Available models:\n' + availableModels.map(m => `- ${m.name} (${m.path})`).join('\n');
          break;
        case 'unknown':
        default:
          ok = false;
          messageText = `Unknown command: ${trimmedCommand}`;
          break;
      }
      
      currentStatus = newStatus;

      const message: TerminalMessage = {
        id: timestamp,
        type: ok ? 'system' : 'error',
        text: messageText,
      };

      return { ok, message, status: currentStatus };

    } catch (error) {
      const message: TerminalMessage = {
        id: timestamp,
        type: 'error',
        text: `An error occurred while processing the command: ${error instanceof Error ? error.message : String(error)}`,
      };
      return { ok: false, message, status: currentStatus };
    }
  } else {
    // Simulate inference
    await new Promise(resolve => setTimeout(resolve, 750 + Math.random() * 500));
    
    if (currentStatus.status !== 'ready' || !currentStatus.model) {
        const message: TerminalMessage = {
            id: timestamp,
            type: 'error',
            text: 'Cannot perform inference. Model is not ready or not loaded.',
        };
        return { ok: false, message, status: currentStatus };
    }

    const response = `This is a simulated response to your prompt: "${trimmedCommand}". The current model is ${currentStatus.model.name}. In a real application, this would be a generated response from the local LLM.`;

    const message: TerminalMessage = {
      id: timestamp,
      type: 'output',
      text: response,
      data: { model: currentStatus.model.name }
    };

    return { ok: true, message, status: currentStatus };
  }
}

export async function getInitialStatus(): Promise<LLMStatus> {
  return currentStatus;
}
