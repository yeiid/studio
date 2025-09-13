// src/ai/flows/process-commands-with-llm.ts
'use server';

/**
 * @fileOverview Processes LLM commands using a Genkit flow.
 *
 * - processCommandsWithLLM - A function that processes LLM commands.
 * - ProcessCommandsWithLLMInput - The input type for the processCommandsWithLLM function.
 * - ProcessCommandsWithLLMOutput - The return type for the processCommandsWithLLM function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProcessCommandsWithLLMInputSchema = z.object({
  command: z.string().describe('The command to process.'),
});
export type ProcessCommandsWithLLMInput = z.infer<typeof ProcessCommandsWithLLMInputSchema>;

const ProcessCommandsWithLLMOutputSchema = z.object({
  action: z.enum(['reload', 'status', 'list', 'unknown']).describe('The action to take based on the command.'),
  modelPath: z.optional(z.string()).describe('The path to the model to reload, if action is reload.'),
  status: z.optional(z.string()).describe('The LLM status, if action is status.'),
});
export type ProcessCommandsWithLLMOutput = z.infer<typeof ProcessCommandsWithLLMOutputSchema>;

export async function processCommandsWithLLM(input: ProcessCommandsWithLLMInput): Promise<ProcessCommandsWithLLMOutput> {
  return processCommandsWithLLMFlow(input);
}

const processCommandsWithLLMPrompt = ai.definePrompt({
  name: 'processCommandsWithLLMPrompt',
  input: {schema: ProcessCommandsWithLLMInputSchema},
  output: {schema: ProcessCommandsWithLLMOutputSchema},
  prompt: `You are a command processor for a local LLM runtime.  Based on the user command, determine the appropriate action to take.

  Valid actions are:
  - reload: Reload the LLM with a new model path.  The modelPath field must be set to the path to the new model.
  - status: Get the status of the LLM.
  - list: List the available models.
  - unknown: The command is not recognized.

  Here are some example commands:
  - ":reload /path/to/model.gguf":  This should result in action=reload and modelPath=/path/to/model.gguf
  - ":status": This should result in action=status.
  - ":list": This should result in action=list.
  - ":help": This should result in action=unknown.

  Command: {{{command}}}
  `,
});

const processCommandsWithLLMFlow = ai.defineFlow(
  {
    name: 'processCommandsWithLLMFlow',
    inputSchema: ProcessCommandsWithLLMInputSchema,
    outputSchema: ProcessCommandsWithLLMOutputSchema,
  },
  async input => {
    const {output} = await processCommandsWithLLMPrompt(input);
    return output!;
  }
);
