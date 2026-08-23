
import Link from 'next/link';
import { ArrowRight, Activity, ShieldCheck, Users, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-50">
      {/* Navigation */}
      <header className="px-8 py-5 flex items-center justify-between border-b border-slate-800/80 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            ⚡
          </div>
          <span>FinPulse <span className="text-indigo-400">HQ</span></span>
        </div>
        
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2 rounded-lg transition-all shadow-lg shadow-indigo-600/20"
          >
            Launch Dashboard <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-5xl mx-auto py-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-8">
          <Zap className="w-4 h-4 text-indigo-400" /> Powered by Next.js 15 & Real-Time WebSockets
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-linear-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent mb-6">
          Enterprise Multi-Tenant FinTech Hub
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Collaborate in real-time, stream high-frequency asset analytics, and manage multi-tenant subdomains smoothly in one modern workspace.
        </p>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left mt-8">
          <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-slate-700 transition-all">
            <Activity className="w-8 h-8 text-indigo-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Streaming Analytics</h3>
            <p className="text-slate-400 text-sm">Real-time asset mapping and data stream tracking powered by Suspense and React 19.</p>
          </div>

          <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-slate-700 transition-all">
            <Users className="w-8 h-8 text-indigo-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Multiplayer Workspace</h3>
            <p className="text-slate-400 text-sm">Discriminated union events keeping WebSocket sync state solid and type-safe.</p>
          </div>

          <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-slate-700 transition-all">
            <ShieldCheck className="w-8 h-8 text-indigo-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Subdomain Multi-Tenancy</h3>
            <p className="text-slate-400 text-sm">Edge Middleware routing incoming requests safely to localized tenant contexts.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

