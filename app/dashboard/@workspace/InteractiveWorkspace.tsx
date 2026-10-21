'use client';

import React, { useState } from 'react';
import {
  Users,
  Lock,
  Send,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  TrendingDown,
  TrendingUp,
  FlaskConical,
  ShieldCheck,
  Zap,
  Play,
  RotateCcw
} from 'lucide-react';

type WorkspaceTab = 'COLLAB' | 'STRESS_TEST' | 'SANDBOX';

interface SimulatedAsset {
  ticker: string;
  name: string;
  allocationPct: number;
}

export default function InteractiveWorkspace() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('COLLAB');
  const [activePeers, setActivePeers] = useState(3);
  const [isLocked, setIsLocked] = useState(true);
  const [makerCheckerStatus, setMakerCheckerStatus] = useState<'PENDING' | 'APPROVED' | 'REJECTED'>('PENDING');

  // Logs for multiplayer event stream
  const [logs, setLogs] = useState<string[]>([
    '[WSS]: Channel #alpha-institutional established.',
    '[Lock]: Analyst_01 acquired lock on Q3-Allocation-Spec.json',
    '[Event]: Maker submitted Rebalance Proposal #842 for Dual-Clearance.',
  ]);
  const [inputVal, setInputVal] = useState('');

  // Stress testing states
  const [activeShockPreset, setActiveShockPreset] = useState<string | null>(null);
  const [shockMagnitude, setShockMagnitude] = useState<number>(0);

  // What-If Sandbox states
  const [sandboxAssets, setSandboxAssets] = useState<SimulatedAsset[]>([
    { ticker: 'NVDA', name: 'NVIDIA Corp', allocationPct: 40 },
    { ticker: 'AAPL', name: 'Apple Inc', allocationPct: 30 },
    { ticker: 'MSFT', name: 'Microsoft Corp', allocationPct: 20 },
    { ticker: 'BND', name: 'Vanguard Total Bond', allocationPct: 10 },
  ]);
  const [newSandboxTicker, setNewSandboxTicker] = useState('');
  const [newSandboxPct, setNewSandboxPct] = useState('');

  // WebSocket message broadcast
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    setLogs((prev) => [`[You]: ${inputVal}`, ...prev]);
    setInputVal('');
  };

  const toggleLock = () => {
    const next = !isLocked;
    setIsLocked(next);
    setLogs((prev) => [
      `[Lock]: Document cell lock ${next ? 'ACQUIRED by Senior Partner' : 'RELEASED'}`,
      ...prev,
    ]);
  };

  const handleApproveClearance = () => {
    setMakerCheckerStatus('APPROVED');
    setLogs((prev) => [
      `[Four-Eyes]: Proposal #842 APPROVED by Senior Partner clearance. Committing delta to Neon PG.`,
      ...prev,
    ]);
  };

  const handleRejectClearance = () => {
    setMakerCheckerStatus('REJECTED');
    setLogs((prev) => [
      `[Four-Eyes]: Proposal #842 FLAGGED for revision. Audit rollback initiated.`,
      ...prev,
    ]);
  };

  const applyPresetShock = (preset: '2008' | 'RATE_HIKE' | 'AI_SURGE') => {
    if (preset === '2008') {
      setActiveShockPreset('2008 Financial Crisis');
      setShockMagnitude(-35.0);
    } else if (preset === 'RATE_HIKE') {
      setActiveShockPreset('Fed +50bps Surprise Hike');
      setShockMagnitude(-9.5);
    } else if (preset === 'AI_SURGE') {
      setActiveShockPreset('AI Productivity Super-Cycle');
      setShockMagnitude(22.0);
    }
  };

  const resetShock = () => {
    setActiveShockPreset(null);
    setShockMagnitude(0);
  };

  const handleAddSandboxAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSandboxTicker || !newSandboxPct) return;
    setSandboxAssets((prev) => [
      ...prev,
      {
        ticker: newSandboxTicker.toUpperCase(),
        name: 'Hypothetical Asset',
        allocationPct: Number(newSandboxPct) || 10,
      },
    ]);
    setNewSandboxTicker('');
    setNewSandboxPct('');
  };

  return (
    <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 shadow-xl backdrop-blur-md flex flex-col justify-between space-y-4">
      {/* Top Header & Tab Navigator */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            <h2 className="font-bold text-base text-slate-100">Multiplayer Workspace</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActivePeers((p) => p + 1)}
              className="text-xs bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2.5 py-1 rounded-full hover:bg-indigo-500/20 transition-all cursor-pointer"
            >
              + {activePeers} Active Analysts
            </button>
          </div>
        </div>

        {/* Tab Selection Navigation */}
        <div className="flex rounded-xl bg-slate-950/80 p-1 border border-slate-800 text-xs font-semibold mb-4">
          <button
            onClick={() => setActiveTab('COLLAB')}
            className={`flex-1 py-1.5 px-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'COLLAB'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Maker-Checker
          </button>

          <button
            onClick={() => setActiveTab('STRESS_TEST')}
            className={`flex-1 py-1.5 px-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'STRESS_TEST'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            Stress Simulator
          </button>

          <button
            onClick={() => setActiveTab('SANDBOX')}
            className={`flex-1 py-1.5 px-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'SANDBOX'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            What-If Sandbox
          </button>
        </div>

        {/* ================= TAB 1: MAKER-CHECKER CLEARANCE ================= */}
        {activeTab === 'COLLAB' && (
          <div className="space-y-3.5">
            {/* Optimistic Document Lock Card */}
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-semibold flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-indigo-400" /> Allocation-Model-Q4.json
                </span>
                <button
                  onClick={toggleLock}
                  className={`text-[11px] px-2 py-0.5 rounded-md border font-semibold transition-all cursor-pointer ${
                    isLocked
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  }`}
                >
                  {isLocked ? 'Cell Locked' : 'Cell Unlocked'}
                </button>
              </div>
              <p className="text-[11px] text-slate-400">
                Optimistic lock prevents conflicting simultaneous modifications across concurrent sessions.
              </p>
            </div>

            {/* Four-Eyes Principle Clearance Card */}
            <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-900/60 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" />
                  Four-Eyes Principle (Dual-Clearance)
                </span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                    makerCheckerStatus === 'APPROVED'
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      : makerCheckerStatus === 'REJECTED'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                  }`}
                >
                  {makerCheckerStatus}
                </span>
              </div>

              <div className="text-xs text-slate-300 space-y-1 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/80">
                <p><strong>Order:</strong> Rebalance 15% NVDA ➔ Hedge in BND</p>
                <p className="text-slate-400 text-[11px]"><strong>Maker:</strong> Analyst_01 (Signed with institutional token)</p>
              </div>

              {makerCheckerStatus === 'PENDING' ? (
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={handleApproveClearance}
                    className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition-all cursor-pointer shadow-md shadow-emerald-600/20"
                  >
                    Approve & Execute (Neon PG)
                  </button>
                  <button
                    onClick={handleRejectClearance}
                    className="py-1.5 px-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                  >
                    Flag Revision
                  </button>
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">
                  Decision recorded into immutable compliance ledger.
                </p>
              )}
            </div>

            {/* Live Activity Feed */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Live WebSocket Audit Stream
              </span>
              <div className="h-24 overflow-y-auto p-2.5 bg-slate-950/90 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1">
                {logs.map((log, index) => (
                  <div key={index} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-indigo-400 mt-0.5 shrink-0" />
                    <span className="break-all">{log}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: REAL-TIME MARKET SHOCK SIMULATOR ================= */}
        {activeTab === 'STRESS_TEST' && (
          <div className="space-y-3.5">
            <p className="text-xs text-slate-400 leading-relaxed">
              Execute factor stress-testing across active portfolio holdings to project potential drawdown under macro shocks.
            </p>

            {/* Presets */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => applyPresetShock('2008')}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  activeShockPreset === '2008 Financial Crisis'
                    ? 'border-rose-500 bg-rose-950/30'
                    : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-1 text-rose-400 text-xs font-bold mb-1">
                  <TrendingDown className="w-3.5 h-3.5" /> 2008 Crisis
                </div>
                <p className="text-[10px] text-slate-400">-35% Liquidity shock</p>
              </button>

              <button
                onClick={() => applyPresetShock('RATE_HIKE')}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  activeShockPreset === 'Fed +50bps Surprise Hike'
                    ? 'border-amber-500 bg-amber-950/30'
                    : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-1 text-amber-400 text-xs font-bold mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Rate Hike
                </div>
                <p className="text-[10px] text-slate-400">+50bps Fed surprise</p>
              </button>

              <button
                onClick={() => applyPresetShock('AI_SURGE')}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  activeShockPreset === 'AI Productivity Super-Cycle'
                    ? 'border-emerald-500 bg-emerald-950/30'
                    : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold mb-1">
                  <TrendingUp className="w-3.5 h-3.5" /> AI Surge
                </div>
                <p className="text-[10px] text-slate-400">+22% Tech expansion</p>
              </button>
            </div>

            {/* Slider */}
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-semibold">Custom Shock Magnitude:</span>
                <span className={`font-mono font-bold ${shockMagnitude >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {shockMagnitude >= 0 ? `+${shockMagnitude}%` : `${shockMagnitude}%`}
                </span>
              </div>
              <input
                type="range"
                min="-50"
                max="50"
                step="1"
                value={shockMagnitude}
                onChange={(e) => {
                  setActiveShockPreset('Custom Slider Shock');
                  setShockMagnitude(Number(e.target.value));
                }}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            {/* Projected Outcome Card */}
            <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 flex items-center justify-between text-xs">
              <div>
                <p className="text-slate-400 text-[11px]">Active Simulation</p>
                <p className="font-semibold text-slate-200">{activeShockPreset || 'Baseline (No Shock Applied)'}</p>
              </div>

              <div className="text-right">
                <p className="text-slate-400 text-[11px]">Projected Portfolio Delta</p>
                <p className={`font-mono font-bold text-sm ${shockMagnitude >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {shockMagnitude >= 0 ? `+${shockMagnitude}%` : `${shockMagnitude}%`}
                </p>
              </div>
            </div>

            {shockMagnitude !== 0 && (
              <button
                onClick={resetShock}
                className="w-full py-1.5 text-xs text-slate-400 hover:text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset Stress Simulation
              </button>
            )}
          </div>
        )}

        {/* ================= TAB 3: WHAT-IF SCENARIO SANDBOX ================= */}
        {activeTab === 'SANDBOX' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <p className="text-slate-400">Isolated In-Memory Branch (Zero DB side-effects)</p>
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-mono text-[10px]">
                Sandbox v2
              </span>
            </div>

            {/* Simulated Allocation List */}
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {sandboxAssets.map((asset, idx) => (
                <div
                  key={idx}
                  className="p-2 rounded-lg bg-slate-950/70 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <span className="font-bold text-slate-100">{asset.ticker}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-indigo-500 h-full rounded-full"
                        style={{ width: `${Math.min(100, asset.allocationPct * 2)}%` }}
                      />
                    </div>
                    <span className="font-mono text-slate-300 w-10 text-right">{asset.allocationPct}%</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Hypothetical Asset */}
            <form onSubmit={handleAddSandboxAsset} className="flex gap-2">
              <input
                type="text"
                placeholder="Ticker (e.g. GLD)"
                value={newSandboxTicker}
                onChange={(e) => setNewSandboxTicker(e.target.value)}
                className="bg-slate-950 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs text-slate-100 w-24 focus:outline-none focus:border-indigo-500"
              />
              <input
                type="number"
                placeholder="Weight %"
                value={newSandboxPct}
                onChange={(e) => setNewSandboxPct(e.target.value)}
                className="bg-slate-950 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs text-slate-100 w-20 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold py-1.5 transition-all cursor-pointer"
              >
                + Test Asset
              </button>
            </form>

            <button
              onClick={() => {
                setActiveTab('COLLAB');
                setMakerCheckerStatus('PENDING');
                setLogs((prev) => [
                  `[Sandbox]: What-If Model committed as Proposed Rebalance to Maker-Checker Queue.`,
                  ...prev,
                ]);
              }}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-indigo-500/20 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-indigo-400" />
              Promote Sandbox Model to Maker-Checker
            </button>
          </div>
        )}
      </div>

      {/* Input Message Form for Live Collaboration */}
      <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-slate-800/80">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Broadcast encrypted peer event..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-2 rounded-lg transition-all cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
