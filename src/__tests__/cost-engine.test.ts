import { describe, it, expect } from 'vitest';
import {
  calculateModelCost,
  rankModelsByCost,
  compareOptimization,
} from '../lib/cost-engine';
import { MODEL_CATALOG } from '../lib/models';

describe('Deterministic Cost Engine', () => {
  const sampleWorkload = {
    inputTokensPerRequest: 1000,
    outputTokensPerRequest: 500,
    requestsPerDay: 1000,
  };

  it('calculates exact cost for GPT-4o', () => {
    const gpt4o = MODEL_CATALOG.find((m) => m.id === 'gpt-4o')!;
    const estimate = calculateModelCost(gpt4o, sampleWorkload);

    // Input: (1000 / 1M) * 2.50 = 0.0025
    // Output: (500 / 1M) * 10.00 = 0.0050
    // Total per request = 0.0075
    expect(estimate.costPerRequest).toBeCloseTo(0.0075, 6);
    expect(estimate.dailyCost).toBeCloseTo(7.5, 4);
    expect(estimate.monthlyCost).toBeCloseTo(225, 2);
  });

  it('ranks models from cheapest to most expensive', () => {
    const ranked = rankModelsByCost(sampleWorkload);
    expect(ranked.length).toBe(MODEL_CATALOG.length);
    expect(ranked[0].monthlyCost).toBeLessThanOrEqual(ranked[1].monthlyCost);
    expect(ranked[0].model.id).toBe('gemini-1.5-flash');
  });

  it('filters models by tier correctly', () => {
    const economyModels = rankModelsByCost(sampleWorkload, 'economy');
    expect(economyModels.every((e) => e.model.tier === 'economy')).toBe(true);
    expect(economyModels.length).toBe(3);
  });

  it('calculates savings between baseline and recommended model', () => {
    const baseline = MODEL_CATALOG.find((m) => m.id === 'gpt-4o')!;
    const recommended = MODEL_CATALOG.find((m) => m.id === 'gpt-4o-mini')!;

    const comparison = compareOptimization(baseline, recommended, sampleWorkload);

    expect(comparison.monthlySavings).toBeGreaterThan(0);
    expect(comparison.savingsPercent).toBeCloseTo(94, 0);
  });
});