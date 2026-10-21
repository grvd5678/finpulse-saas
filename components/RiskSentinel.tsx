'use client';

import React, { useState, useTransition } from 'react';
import { ShieldAlert, Zap, ArrowRight, CheckCircle2, TrendingDown, Layers } from 'lucide-react';
import { applyAiHedge } from '@/lib/actions';

interface Asset {
  id: number;
  ticker: string;
  name: string;
  price: string;
  changePct: string;
}

interface RiskSentinelProps {
  assets: Asset[];
}

export default function RiskSentinel({ assets }: RiskSentinelProps) {
  const [isPending, startTransition] = useTransition();
  const [hedgeApplied, setHedgeApplied] = useState(false);

  const totalValue = assets.reduce((acc, curr) => acc + (Number(curr.price) || 0), 0);

  // Find asset with highest concentration
  let highestAsset: Asset | null = null;
  let highestWeight = 0;

  if (totalValue > 0) {
    assets.forEach((a) => {
      const weight = ((Number(a.price) || 0) / totalValue) * 100;
      if (weight > highestWeight) {
        highestWeight = weight;
        highestAsset = a;
      }
    });
  }

  const isConcentrated = highestWeight >= 35 && highestAsset !== null;

  // Determine dynamic risk score
  const riskScore = assets.length === 0 ? 10 : isConcentrated ? 82 : Math.max(30, 75 - assets.length * 8);

  const handleApplyHedge = () => {
    startTransition(async () => {
      await applyAiHedge('BND', 'Vanguard Total Bond Market ETF', '72.40', '0.15');
      setHedgeApplied(true);
    });
  };

  return (
    <div className="mb-4 rounded-xl border border-indigo-900/50 bg-gradient-to-br from-indigo-950/40 via-slate-900/50 to-slate-950 p-4 relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-100 flex items-center gap-1.5">
              AI Risk Sentinel
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Streaming RSC
              </span>
            </h4>
          </div>
        </div>

        {/* Dynamic Risk Gauge */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Risk Exposure:</span>
          <span
            className={`font-mono font-bold px-2 py-0.5 rounded-md border ${
              riskScore > 70
                ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                : riskScore > 40
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            }`}
          >
            {riskScore}/100 {riskScore > 70 ? '• High' : riskScore > 40 ? '• Moderate' : '• Low'}
          </span>
        </div>
      </div>

      {/* Real-time Analysis Insight */}
      <div className="space-y-2 text-xs">
        {isConcentrated && highestAsset ? (
          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200/90 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-300">
                Single-Asset Concentration Alert: {(highestAsset as Asset).ticker} ({highestWeight.toFixed(1)}% of portfolio)
              </p>
              <p className="text-amber-200/70 text-[11px] mt-0.5 leading-relaxed">
                Portfolio is significantly skewed towards a single asset. Severe market drawdowns in this holding will directly compromise overall performance.
              </p>
            </div>
          </div>
        ) : (
          <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300 flex items-start gap-2">
            <Layers className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-slate-200">Sector Dispersion Optimal</p>
              <p className="text-slate-400 text-[11px] mt-0.5">
                Holdings are distributed without critical single-ticker bottlenecks. Active volatility remains within expected bounds.
              </p>
            </div>
          </div>
        )}

        {/* 1-Click Actionable AI Rebalance Recommendation */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80">
          <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
            <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Suggestion: Rebalance with <strong>BND (Treasuries/Bonds)</strong> to lower beta.</span>
          </div>

          <button
            onClick={handleApplyHedge}
            disabled={isPending || hedgeApplied}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              hedgeApplied
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20'
            }`}
          >
            {isPending ? (
              'Hedging...'
            ) : hedgeApplied ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Hedge Active
              </>
            ) : (
              <>
                1-Click Apply AI Hedge <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

