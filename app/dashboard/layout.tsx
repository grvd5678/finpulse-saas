// app/dashboard/layout.tsx
import { ThemeToggle } from '@/components/ThemeToggle';
import { UserButton } from '@clerk/nextjs'; // ✨ Invite the UserButton to the party!

export default function DashboardLayout({
  children,
  analytics,
  workspace,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  workspace: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      {/* Top Navigation Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800/60 bg-slate-900/40 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="text-emerald-400 text-lg">⚡</span>
          <h1 className="font-bold text-lg text-emerald-400">Alpha HQ</h1>
        </div>

        <div className="flex items-center gap-4">
          {/* ☀️🌙 Our Cute Theme Toggle Switch! */}
          <ThemeToggle />

          {/* 🤳 THE VIP WRISTBAND! */}
          <UserButton />

          {/* Tenant Badge */}
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Tenant Context: Alpha Capital
          </span>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="p-6 max-w-7xl mx-auto space-y-6">
        {/* The Executive Overview (children) */}
        {children}
        
        {/* The Parallel Routes Grid! */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {analytics}
          {workspace}
        </div>
      </main>
    </div>
  );
}