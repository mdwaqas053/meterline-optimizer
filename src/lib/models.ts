export type ModelTier = 'economy' | 'balanced' | 'frontier';

export interface LLMModel {
  id: string;
  provider: string;
  name: string;
  tier: ModelTier;
  inputCostPerMillion: number;  // USD per 1M input tokens
  outputCostPerMillion: number; // USD per 1M output tokens
}

export const MODEL_CATALOG: LLMModel[] = [
  // Tier 1: Economy / Fast
  {
    id: 'gemini-1.5-flash',
    provider: 'Google',
    name: 'Gemini 1.5 Flash',
    tier: 'economy',
    inputCostPerMillion: 0.075,
    outputCostPerMillion: 0.30,
  },
  {
    id: 'gpt-4o-mini',
    provider: 'OpenAI',
    name: 'GPT-4o mini',
    tier: 'economy',
    inputCostPerMillion: 0.15,
    outputCostPerMillion: 0.60,
  },
  {
    id: 'deepseek-v3',
    provider: 'DeepSeek',
    name: 'DeepSeek V3',
    tier: 'economy',
    inputCostPerMillion: 0.27,
    outputCostPerMillion: 1.10,
  },

  // Tier 2: Balanced
  {
    id: 'llama-3.3-70b-groq',
    provider: 'Meta (Groq)',
    name: 'Llama 3.3 70B',
    tier: 'balanced',
    inputCostPerMillion: 0.59,
    outputCostPerMillion: 0.79,
  },
  {
    id: 'claude-3.5-haiku',
    provider: 'Anthropic',
    name: 'Claude 3.5 Haiku',
    tier: 'balanced',
    inputCostPerMillion: 0.80,
    outputCostPerMillion: 4.00,
  },
  {
    id: 'gemini-1.5-pro',
    provider: 'Google',
    name: 'Gemini 1.5 Pro',
    tier: 'balanced',
    inputCostPerMillion: 1.25,
    outputCostPerMillion: 5.00,
  },

  // Tier 3: Frontier / Reasoning
  {
    id: 'mistral-large',
    provider: 'Mistral',
    name: 'Mistral Large',
    tier: 'frontier',
    inputCostPerMillion: 2.00,
    outputCostPerMillion: 6.00,
  },
  {
    id: 'gpt-4o',
    provider: 'OpenAI',
    name: 'GPT-4o',
    tier: 'frontier',
    inputCostPerMillion: 2.50,
    outputCostPerMillion: 10.00,
  },
  {
    id: 'claude-3.5-sonnet',
    provider: 'Anthropic',
    name: 'Claude 3.5 Sonnet',
    tier: 'frontier',
    inputCostPerMillion: 3.00,
    outputCostPerMillion: 15.00,
  },
];