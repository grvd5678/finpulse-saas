'use client';

import React, { useState } from 'react';
import { Users, FileText, Lock, RefreshCw, Send, CheckCircle2 } from 'lucide-react';

export default function InteractiveWorkspace() {
  const [activePeers, setActivePeers] = useState(3);
  const [isLocked, setIsLocked] = useState(true);
  const [logs, setLogs] = useState<string[]>([
    'Connected to WSS endpoint.',
    'Optimistic lock acquired for Q3-Portfolio-Allocation.docx',
  ]);
  const [inputVal, setInputVal] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    setLogs((prev) => [`[You]: ${inputVal}`, ...prev]);
    setInputVal('');
  };

  const toggleLock = () => {
    const newLockState = !isLocked;
    setIsLocked(newLockState);
    setLogs((prev) => [
      `[Event]: Cell lock state updated to ${newLockState ? 'LOCKED' : 'UNLOCKED'}`,
      ...prev,
    ]);
  };

  const simulatePeerJoin = () => {
    setActivePeers((prev) => prev + 1);
    setLogs((prev) => [`[System]: New peer joined session`, ...prev]);
  };

  return (
    <div className="h-full flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            <h2 className="font-semibold text-lg text-slate-100">Multiplayer Workspace</h2>
          </div>
          <button
            onClick={simulatePeerJoin}
            className="text-xs bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2.5 py-1 rounded-full hover:bg-indigo-500/20 transition-all cursor-pointer"
          >
            + {activePeers} Active Peers
          </button>
        </div>

        {/* Document Card */}
        <div className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
              <FileText className="w-4 h-4 text-indigo-400" /> Q3-Portfolio-Allocation.docx
            </div>
            <button
              onClick={toggleLock}
              className={`text-xs px-2 py-0.5 rounded border transition-all cursor-pointer ${
                isLocked
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
              }`}
            >
              {isLocked ? 'Locked' : 'Unlocked'}
            </button>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Collaborative sync active using discriminated WebSocket payloads.
          </p>

          <div className="flex items-center gap-2 text-xs text-amber-400">
            <Lock className="w-3.5 h-3.5" />
            {isLocked ? 'Cell locks synchronized across active team members.' : 'Cell locks disabled for editing.'}
          </div>
        </div>

        {/* Live Feed / Activity Stream */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Live WebSocket Activity</p>
          <div className="h-28 overflow-y-auto p-2.5 bg-slate-950/80 rounded-lg border border-slate-800/80 font-mono text-xs text-slate-300 space-y-1.5">
            {logs.map((log, index) => (
              <div key={index} className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-indigo-400 mt-0.5 shrink-0" />
                <span className="break-all">{log}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Input Event Trigger */}
      <form onSubmit={handleSendMessage} className="flex gap-2 pt-2">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Broadcast payload..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-lg transition-all"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}