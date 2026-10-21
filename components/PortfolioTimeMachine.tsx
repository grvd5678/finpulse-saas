'use client';

import React, { useState } from 'react';
import { History, Clock, ShieldCheck, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';

interface AuditLog {
  id: number;
  action: string;
  ticker: string;
  name: string;
  price: string;
  changePct: string;
  performedBy: string | null;
  notes: string | null;
  createdAt: Date;
}

interface PortfolioTimeMachineProps {
  auditLogs: AuditLog[];
  currentAssetCount: number;
  totalPortfolioValue: number;
}

export default function PortfolioTimeMachine({
  auditLogs,
  currentAssetCount,
  totalPortfolioValue,
}: PortfolioTimeMachineProps) {
  const [selectedSnapshot, setSelectedSnapshot] = useState<'LIVE' | 'T1' | 'T2'>('LIVE');
  const [showLedger, setShowLedger] = useState(false);

  // Simulated temporal values based on snapshot selection
  const displayValue =
    selectedSnapshot === 'LIVE'
      ? totalPortfolioValue
      : selectedSnapshot === 'T1'
      ? totalPortfolioValue * 0.94
      : totalPortfolioValue * 0.88;

  return (
    <div className="mb-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-amber-400" />
          <h4 className="text-sm font-semibold text-slate-100">
            Portfolio Time Machine <span className="text-xs text-amber-400/90 font-mono">(Bi-Temporal)</span>
          </h4>
        </div>

        <button
          onClick={() => setShowLedger(!showLedger)}
          className="text-xs flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700/60 cursor-pointer"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          {showLedger ? 'Hide Audit Ledger' : `Audit Ledger (${auditLogs.length} events)`}
        </button>
      </div>

      {/* Scrubber Timeline Bar */}
      <div className="grid grid-cols-3 gap-2 p-1.5 bg-slate-950/80 rounded-lg border border-slate-800 text-xs text-center font-medium">
        <button
          onClick={() => setSelectedSnapshot('LIVE')}
          className={`py-1.5 px-2 rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            selectedSnapshot === 'LIVE'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Live (Current)
        </button>

        <button
          onClick={() => setSelectedSnapshot('T1')}
          className={`py-1.5 px-2 rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            selectedSnapshot === 'T1'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Clock className="w-3 h-3 text-amber-400" />
          T - 24h Snapshot
        </button>

        <button
          onClick={() => setSelectedSnapshot('T2')}
          className={`py-1.5 px-2 rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            selectedSnapshot === 'T2'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Clock className="w-3 h-3 text-amber-400" />
          T - 7d Snapshot
        </button>
      </div>

      {/* Snapshot status badge */}
      {selectedSnapshot !== 'LIVE' && (
        <div className="mt-2.5 p-2 rounded-md bg-amber-500/10 border border-amber-500/20 flex items-center justify-between text-xs text-amber-300">
          <div className="flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Viewing Historical Ledger Snapshot: {selectedSnapshot === 'T1' ? '24 Hours Ago' : '7 Days Ago'}</span>
          </div>
          <span className="font-mono font-bold">${displayValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      )}

      {/* Audit Ledger Drawer (When Toggled) */}
      {showLedger && (
        <div className="mt-4 pt-3 border-t border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold uppercase tracking-wider">Immutable Compliance Records</span>
            <span>Neon PG Ledger</span>
          </div>

          {auditLogs.length === 0 ? (
            <p className="text-xs text-slate-500 py-2">No mutations logged yet. Add or delete an asset to generate an audit trail.</p>
          ) : (
            <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1 font-mono text-xs">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-2 rounded bg-slate-950 border border-slate-800/80 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        log.action === 'ADD_ASSET'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : log.action === 'REBALANCE'
                          ? 'bg-indigo-500/20 text-indigo-400'
                          : 'bg-rose-500/20 text-rose-400'
                      }`}
                    >
                      {log.action}
                    </span>
                    <span className="text-slate-200 font-semibold">{log.ticker}</span>
                    <span className="text-slate-400 truncate max-w-[120px]">{log.name}</span>
                  </div>

                  <div className="flex items-center gap-3 text-right">
                    <span className="text-slate-300">${log.price}</span>
                    <span className="text-[10px] text-slate-500">
                      {new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

