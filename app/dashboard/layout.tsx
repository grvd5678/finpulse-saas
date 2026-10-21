// app/dashboard/layout.tsx
import { headers } from 'next/headers';
import { ThemeToggle } from '@/components/ThemeToggle';
import { UserButton } from '@clerk/nextjs';
import { getTenantConfig } from '@/lib/tenantConfig';

export default async function DashboardLayout({
  children,
  analytics,
  workspace,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  workspace: React.ReactNode;
}) {
  const headerList = await headers();
  const tenantKey = headerList.get('x-tenant') || 'alpha';
  const tenant = getTenantConfig(tenantKey);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      {/* Top Navigation Header with Dynamic Tenant Branding */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800/60 bg-slate-900/40 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <span className="text-lg">{tenant.logo.split(' ')[0]}</span>
          <h1 className={`font-bold text-lg ${tenant.textColor}`}>{tenant.logo}</h1>
        </div>

        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* User Profile */}
          <UserButton />

          {/* Dynamic Tenant Badge */}
          <span className={`text-xs font-medium px-3 py-1 rounded-full border ${tenant.badgeColor}`}>
            Tenant Context: {tenant.name}
          </span>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="p-6 max-w-7xl mx-auto space-y-6">
        {/* The Executive Overview (children) */}
        {children}
        
        {/* The Parallel Routes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {analytics}
          {workspace}
        </div>
      </main>
    </div>
  );
}
