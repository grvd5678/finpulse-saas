import { getLiveAssets, getAuditLogs } from "@/lib/getAssets";
import AddAssetForm from "@/components/AddAssetForm";
import PortfolioTimeMachine from "@/components/PortfolioTimeMachine";
import RiskSentinel from "@/components/RiskSentinel";
import { deleteAsset } from "@/lib/actions";

export default async function AnalyticsSlot() {
  const liveAssets = await getLiveAssets();
  const auditLogs = await getAuditLogs(15);

  const totalValue = liveAssets.reduce((sum, a) => sum + (Number(a.price) || 0), 0);

  return (
    <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 shadow-xl backdrop-blur-md space-y-4">
      {/* 🧠 1. Native AI Financial Risk Officer (Streaming RSC) */}
      <RiskSentinel assets={liveAssets} />

      {/* ⚡ 2. Portfolio Time Machine (Bi-Temporal Ledger) */}
      <PortfolioTimeMachine
        auditLogs={auditLogs}
        currentAssetCount={liveAssets.length}
        totalPortfolioValue={totalValue}
      />

      {/* 📈 3. Live Holdings Heading */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div>
          <h3 className="font-bold text-base text-slate-100">Live Asset Holdings</h3>
          <p className="text-xs text-slate-400">Directly synchronized with Neon PostgreSQL</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400">Total Portfolio Value</p>
          <p className="font-mono font-bold text-sm text-emerald-400">
            ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>
      
      {liveAssets.length === 0 ? (
        <div className="py-8 text-center text-slate-500 text-sm border border-dashed border-slate-800 rounded-xl">
          No live assets found in Neon. Add your first asset below!
        </div>
      ) : (
        <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
          {liveAssets.map((asset) => {
            const deleteAssetWithId = deleteAsset.bind(null, asset.id);

            return (
              <div
                key={asset.id}
                className="flex justify-between items-center p-3 rounded-xl bg-slate-950/70 border border-slate-800/90 hover:border-slate-700 transition-all"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-sm text-slate-100">{asset.ticker}</p>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                      #A{asset.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 truncate max-w-[180px]">{asset.name}</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-mono font-medium text-sm text-slate-100">${asset.price}</p>
                    <p className={`text-xs font-semibold ${Number(asset.changePct) >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {Number(asset.changePct) >= 0 ? '+' : ''}{asset.changePct}%
                    </p>
                  </div>

                  <form action={deleteAssetWithId}>
                    <button 
                      type="submit" 
                      className="text-xs text-rose-400 hover:text-rose-300 transition-colors px-2 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 cursor-pointer"
                      title="Liquidate asset from Neon DB"
                    >
                      ✕
                    </button>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Asset Form */}
      <AddAssetForm /> 
    </div>
  );
}
