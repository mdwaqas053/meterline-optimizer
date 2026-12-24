'use client';

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Calculator, TrendingDown, Layers, Zap } from 'lucide-react';
import { MODEL_CATALOG, ModelTier } from '../lib/models';
import { rankModelsByCost, compareOptimization } from '../lib/cost-engine';

const TIER_BADGES: Record<ModelTier, string> = {
  economy: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  balanced: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  frontier: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
};

const TIER_COLORS: Record<ModelTier, string> = {
  economy: '#34d399',
  balanced: '#fbbf24',
  frontier: '#fb7185',
};

function formatUSD(amount: number): string {
  if (amount < 0.01 && amount > 0) return `$${amount.toFixed(5)}`;
  if (amount < 1) return `$${amount.toFixed(4)}`;
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function Home() {
  const [inputTokens, setInputTokens] = useState(1000);
  const [outputTokens, setOutputTokens] = useState(500);
  const [requestsPerDay, setRequestsPerDay] = useState(1000);
  const [selectedTier, setSelectedTier] = useState<ModelTier | 'all'>('all');
  const [baselineId, setBaselineId] = useState('gpt-4o');
  const [recommendedId, setRecommendedId] = useState('gpt-4o-mini');

  const workload = useMemo(
    () => ({
      inputTokensPerRequest: Math.max(0, inputTokens),
      outputTokensPerRequest: Math.max(0, outputTokens),
      requestsPerDay: Math.max(0, requestsPerDay),
    }),
    [inputTokens, outputTokens, requestsPerDay]
  );

  const rankedModels = useMemo(
    () =>
      rankModelsByCost(
        workload,
        selectedTier === 'all' ? undefined : selectedTier
      ),
    [workload, selectedTier]
  );

  const comparison = useMemo(() => {
    const baseline =
      MODEL_CATALOG.find((m) => m.id === baselineId) ?? MODEL_CATALOG[7];
    const recommended =
      MODEL_CATALOG.find((m) => m.id === recommendedId) ?? MODEL_CATALOG[1];
    return compareOptimization(baseline, recommended, workload);
  }, [baselineId, recommendedId, workload]);

  const chartData = rankedModels.map((item) => ({
    name: item.model.name,
    monthlyCost: Number(item.monthlyCost.toFixed(2)),
    tier: item.model.tier,
  }));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium mb-1">
              <Zap className="w-4 h-4" />
              <span>LLM Cost Optimizer</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              Meterline Optimizer
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Estimate and compare deterministic API costs across major AI
              models.
            </p>
          </div>
        </header>

        {/* Workload Inputs + Savings Card */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-5">
            <div className="flex items-center gap-2 font-semibold text-lg">
              <Calculator className="w-5 h-5 text-emerald-400" />
              <h2>Workload Parameters</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="space-y-2 text-sm">
                <span className="text-slate-400">Input tokens / req</span>
                <input
                  type="number"
                  min={0}
                  value={inputTokens}
                  onChange={(e) => setInputTokens(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </label>

              <label className="space-y-2 text-sm">
                <span className="text-slate-400">Output tokens / req</span>
                <input
                  type="number"
                  min={0}
                  value={outputTokens}
                  onChange={(e) => setOutputTokens(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </label>

              <label className="space-y-2 text-sm">
                <span className="text-slate-400">Requests / day</span>
                <input
                  type="number"
                  min={0}
                  value={requestsPerDay}
                  onChange={(e) => setRequestsPerDay(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <label className="space-y-2 text-sm">
                <span className="text-slate-400">Baseline model</span>
                <select
                  value={baselineId}
                  onChange={(e) => setBaselineId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                >
                  {MODEL_CATALOG.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.provider})
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-2 text-sm">
                <span className="text-slate-400">Compare with</span>
                <select
                  value={recommendedId}
                  onChange={(e) => setRecommendedId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                >
                  {MODEL_CATALOG.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.provider})
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Savings Highlight */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-semibold text-lg mb-4">
                <TrendingDown className="w-5 h-5 text-emerald-400" />
                <h2>Monthly Savings</h2>
              </div>
              <p className="text-4xl font-bold text-emerald-400">
                {comparison.monthlySavings >= 0 ? '' : '-'}
                {formatUSD(Math.abs(comparison.monthlySavings))}
              </p>
              <p className="text-sm text-slate-400 mt-1">
                {comparison.savingsPercent >= 0 ? 'Save' : 'Extra'}{' '}
                <span className="text-slate-100 font-semibold">
                  {Math.abs(comparison.savingsPercent).toFixed(1)}%
                </span>{' '}
                per month
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {comparison.baseline.model.name}
                </span>
                <span>{formatUSD(comparison.baseline.monthlyCost)}/mo</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {comparison.recommended.model.name}
                </span>
                <span className="text-emerald-400">
                  {formatUSD(comparison.recommended.monthlyCost)}/mo
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Chart */}
        <section className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 font-semibold text-lg">
              <Layers className="w-5 h-5 text-emerald-400" />
              <h2>Monthly Cost Comparison (USD)</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['all', 'economy', 'balanced', 'frontier'] as const).map(
                (tier) => (
                  <button
                    key={tier}
                    onClick={() => setSelectedTier(tier)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition ${
                      selectedTier === tier
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {tier}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 16, left: 0, bottom: 20 }}
              >
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  angle={-15}
                  textAnchor="end"
                />
                <YAxis
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  formatter={(value) => [`$${Number(value).toFixed(2)}`, 'Monthly']}
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.5rem',
                    color: '#f8fafc',
                  }}
                />
                <Bar dataKey="monthlyCost" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, idx) => (
                    <Cell key={idx} fill={TIER_COLORS[entry.tier]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Table */}
        <section className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-800/60 text-slate-300">
                <tr>
                  <th className="px-6 py-3 font-medium">Model</th>
                  <th className="px-6 py-3 font-medium">Provider</th>
                  <th className="px-6 py-3 font-medium">Tier</th>
                  <th className="px-6 py-3 font-medium text-right">
                    Cost / Req
                  </th>
                  <th className="px-6 py-3 font-medium text-right">Daily</th>
                  <th className="px-6 py-3 font-medium text-right">
                    Monthly (30d)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {rankedModels.map((item) => (
                  <tr
                    key={item.model.id}
                    className="hover:bg-slate-800/40 transition"
                  >
                    <td className="px-6 py-3 font-medium text-slate-100">
                      {item.model.name}
                    </td>
                    <td className="px-6 py-3 text-slate-400">
                      {item.model.provider}
                    </td>
                    <td className="px-6 py-3">
                      <span
                        className={`inline-block px-2 py-0.5 text-xs rounded-full border capitalize ${
                          TIER_BADGES[item.model.tier]
                        }`}
                      >
                        {item.model.tier}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-right font-mono text-slate-300">
                      {formatUSD(item.costPerRequest)}
                    </td>
                    <td className="px-6 py-3 text-right font-mono text-slate-300">
                      {formatUSD(item.dailyCost)}
                    </td>
                    <td className="px-6 py-3 text-right font-mono font-semibold text-emerald-400">
                      {formatUSD(item.monthlyCost)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}