import type { Model } from '@/lib/types';

export const availableModels: Model[] = [
  {
    id: 'tinyllama-1.1b',
    name: 'TinyLlama-1.1B-Chat-v1.0.Q4_K_M.gguf',
    path: '/models/tinyllama-1.1b-chat-v1.0.q4_k_m.gguf',
    size: '668 MB',
    ram: '1.2 GB',
  },
  {
    id: 'phi-2',
    name: 'Phi-2.Q4_K_M.gguf',
    path: '/models/phi-2.q4_k_m.gguf',
    size: '1.6 GB',
    ram: '2.5 GB',
  },
  {
    id: 'mistral-7b',
    name: 'Mistral-7B-Instruct-v0.2.Q4_K_M.gguf',
    path: '/models/mistral-7b-instruct-v0.2.q4_k_m.gguf',
    size: '4.1 GB',
    ram: '5.5 GB',
  },
];

export const defaultModel = availableModels[0];
