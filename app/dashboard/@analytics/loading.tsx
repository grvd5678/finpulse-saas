export default function AnalyticsLoading() {
  return (
    <div className="h-full flex flex-col justify-center items-center py-12 text-slate-400 space-y-3 animate-pulse">
      <div className="h-6 w-32 bg-slate-800 rounded"></div>
      <div className="h-16 w-full bg-slate-900 rounded-lg"></div>
      <div className="h-16 w-full bg-slate-900 rounded-lg"></div>
      <p className="text-xs text-indigo-400">Streaming market feeds...</p>
    </div>
  );
}