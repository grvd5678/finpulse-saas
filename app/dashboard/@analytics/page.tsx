import { getLiveAssets } from "@/lib/getAssets";
import AddAssetForm from "@/components/AddAssetForm";
import { deleteAsset } from "@/lib/actions";

export default async function AnalyticsSlot() {
  const liveAssets = await getLiveAssets();

  return (
    <div className="p-4 rounded-xl bg-card border border-border">
      <h3 className="font-semibold text-lg mb-4">Live Asset Holdings</h3>
      
      {liveAssets.length === 0 ? (
        <p className="text-muted-foreground text-sm">No live assets found in Neon. Add some below!</p>
      ) : (
        <div className="space-y-3">
          {liveAssets.map((asset) => {
            const deleteAssetWithId = deleteAsset.bind(null, asset.id);

            return (
              <div key={asset.id} className="flex justify-between items-center p-3 rounded-lg bg-accent/50">
                <div>
                  <p className="font-bold">{asset.ticker}</p>
                  <p className="text-xs text-muted-foreground">{asset.name}</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-mono font-medium">${asset.price}</p>
                    <p className={`text-xs ${Number(asset.changePct) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {Number(asset.changePct) >= 0 ? '+' : ''}{asset.changePct}%
                    </p>
                  </div>

                  <form action={deleteAssetWithId}>
                    <button 
                      type="submit" 
                      className="text-xs text-red-400 hover:text-red-300 transition-colors px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20"
                      title="Delete asset"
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

      <AddAssetForm /> 
    </div>
  );
}