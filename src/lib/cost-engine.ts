import { LLMModel, MODEL_CATALOG, ModelTier } from './models';

export interface WorkloadInput {
  inputTokensPerRequest: number;
  outputTokensPerRequest: number;
  requestsPerDay: number;
}

export interface ModelCostEstimate {
  model: LLMModel;
  costPerRequest: number;
  dailyCost: number;
  monthlyCost: number; // 30 days
}

export interface OptimizationComparison {
  baseline: ModelCostEstimate;
  recommended: ModelCostEstimate;
  monthlySavings: number;
  savingsPercent: number;
}

/**
 * Calculates deterministic USD cost for a single LLM model based on workload.
 */
export function calculateModelCost(
  model: LLMModel,
  workload: WorkloadInput
): ModelCostEstimate {
  const inputCost =
    (workload.inputTokensPerRequest / 1_000_000) * model.inputCostPerMillion;
  const outputCost =
    (workload.outputTokensPerRequest / 1_000_000) * model.outputCostPerMillion;

  const costPerRequest = inputCost + outputCost;
  const dailyCost = costPerRequest * workload.requestsPerDay;
  const monthlyCost = dailyCost * 30;

  return {
    model,
    costPerRequest,
    dailyCost,
    monthlyCost,
  };
}

/**
 * Ranks all models in the catalog from cheapest to most expensive.
 */
export function rankModelsByCost(
  workload: WorkloadInput,
  tierFilter?: ModelTier
): ModelCostEstimate[] {
  const models = tierFilter
    ? MODEL_CATALOG.filter((m) => m.tier === tierFilter)
    : MODEL_CATALOG;

  return models
    .map((model) => calculateModelCost(model, workload))
    .sort((a, b) => a.monthlyCost - b.monthlyCost);
}

/**
 * Compares a baseline model against a recommended (cheaper) model.
 */
export function compareOptimization(
  baselineModel: LLMModel,
  recommendedModel: LLMModel,
  workload: WorkloadInput
): OptimizationComparison {
  const baseline = calculateModelCost(baselineModel, workload);
  const recommended = calculateModelCost(recommendedModel, workload);

  const monthlySavings = baseline.monthlyCost - recommended.monthlyCost;
  const savingsPercent =
    baseline.monthlyCost > 0
      ? (monthlySavings / baseline.monthlyCost) * 100
      : 0;

  return {
    baseline,
    recommended,
    monthlySavings,
    savingsPercent,
  };
}