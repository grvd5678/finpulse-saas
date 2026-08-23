export interface TenantConfig {
  name: string;
  badgeColor: string;
  borderColor: string;
  textColor: string;
  accentBg: string;
  logo: string;
}

export const tenantConfigs: Record<string, TenantConfig> = {
  alpha: {
    name: 'Alpha Capital',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    borderColor: 'border-emerald-500/20',
    textColor: 'text-emerald-400',
    accentBg: 'bg-emerald-600',
    logo: '⚡ Alpha HQ',
  },
  acme: {
    name: 'Acme Financial',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    borderColor: 'border-purple-500/20',
    textColor: 'text-purple-400',
    accentBg: 'bg-purple-600',
    logo: '🚀 Acme Corp',
  },
  default: {
    name: 'FinPulse SaaS',
    badgeColor: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
    borderColor: 'border-indigo-500/20',
    textColor: 'text-indigo-400',
    accentBg: 'bg-indigo-600',
    logo: '🌐 FinPulse Workspace',
  },
};

export function getTenantConfig(tenant: string): TenantConfig {
  return tenantConfigs[tenant.toLowerCase()] || tenantConfigs.default;
}