'use client';

import React, { useState, useEffect } from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';

interface Stock {
  ticker: string;
  name: string;
  price: number;
  change: number;
  status: 'up' | 'down' | 'same';
}

export default function LiveStockFeed() {
  const [stocks, setStocks] = useState<Stock[]>([
    { ticker: 'AAPL', name: 'Apple Inc.', price: 224.23, change: 1.4, status: 'same' },
    { ticker: 'NVDA', name: 'NVIDIA Corp.', price: 128.15, change: 3.8, status: 'same' },
    { ticker: 'MSFT', name: 'Microsoft Corp.', price: 448.9, change: 0.9, status: 'same' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStocks((prevStocks) =>
        prevStocks.map((stock) => {
          const delta = (Math.random() - 0.48) * 1.5;
          const newPrice = Math.max(10, stock.price + delta);
          const status = delta > 0 ? 'up' : 'down';
          const newChange = Number((stock.change + delta * 0.1).toFixed(2));

          return {
            ...stock,
            price: Number(newPrice.toFixed(2)),
            change: newChange,
            status,
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-400" />
            <h2 className="font-semibold text-lg text-slate-100">Live Asset Analytics</h2>
          </div>
          <span className="text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center gap-1.5 animate-pulse">
            <Activity className="w-3 h-3" /> Live Feed (2s)
          </span>
        </div>

        <div className="space-y-3">
          {stocks.map((stock) => (
            <div
              key={stock.ticker}
              className={`flex items-center justify-between p-3 rounded-lg bg-slate-950/60 border transition-colors duration-500 ${
                stock.status === 'up'
                  ? 'border-emerald-500/40 bg-emerald-950/10'
                  : stock.status === 'down'
                  ? 'border-rose-500/40 bg-rose-950/10'
                  : 'border-slate-800'
              }`}
            >
              <div>
                <p className="font-bold text-sm text-slate-100">{stock.ticker}</p>
                <p className="text-xs text-slate-400">{stock.name}</p>
              </div>
              <div className="text-right">
                <p
                  className={`font-mono text-sm font-semibold transition-colors duration-300 ${
                    stock.status === 'up'
                      ? 'text-emerald-400'
                      : stock.status === 'down'
                      ? 'text-rose-400'
                      : 'text-slate-100'
                  }`}
                >
                  ${stock.price.toFixed(2)}
                </p>
                <span
                  className={`text-xs font-medium flex items-center justify-end ${
                    stock.change >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {stock.change >= 0 ? `+${stock.change}%` : `${stock.change}%`}
                  {stock.change >= 0 ? (
                    <ArrowUpRight className="w-3 h-3 ml-0.5" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3 ml-0.5" />
                  )}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <span>Polling: Active</span>
        <span>Provider: Real-Time Stream API</span>
      </div>
    </div>
  );
}