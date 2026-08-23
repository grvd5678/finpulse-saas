import Link from 'next/link';
import { Building2, ShieldCheck, ArrowRight } from 'lucide-react';

interface TenantPageProps {
  params: Promise<{ tenant: string }>;
}

export default async function TenantPage({ params }: TenantPageProps) {
  const { tenant } = await params;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center">
      <div className="p-4 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 mb-6">
        <Building2 className="w-12 h-12 text-indigo-400" />
      </div>

      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-800 bg-slate-900 text-xs font-medium text-slate-400 mb-4">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Isolated Multi-Tenant Sandbox
      </div>

      <h1 className="text-4xl font-extrabold tracking-tight mb-2 capitalize">
        Welcome to <span className="text-indigo-400">{tenant}</span> Portal
      </h1>

      <p className="text-slate-400 max-w-md text-sm mb-8">
        Edge Middleware successfully intercepted your domain header and dynamically routed you to the isolated context for <strong className="text-slate-200">{tenant}</strong>.
      </p>

      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-5 py-2.5 rounded-lg transition-all shadow-lg shadow-indigo-600/20 text-sm"
      >
        Go to Tenant Workspace <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}