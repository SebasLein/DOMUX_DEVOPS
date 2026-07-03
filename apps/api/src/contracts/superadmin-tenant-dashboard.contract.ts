export interface TenantHealthSummary {
  tenantId: string;
  tenantName: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  plan: 'PILOT' | 'STARTER' | 'GROWTH' | 'PREMIUM' | 'ENTERPRISE';
  modules: string[];
  onboardingState: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETE' | 'PAUSED';
  health: 'HEALTHY' | 'OBSERVATION' | 'DEGRADED' | 'CRITICAL';
  lastActivityAt?: string;
  openIncidents: number;
}

export interface CreateTenantInput {
  legalName: string;
  displayName: string;
  slug: string;
  plan: 'PILOT' | 'STARTER' | 'GROWTH' | 'PREMIUM' | 'ENTERPRISE';
  adminName?: string;
  adminEmail?: string;
  adminPhone?: string;
  branding?: {
    primaryColor?: string;
    logoUrl?: string;
  };
}

export interface ToggleTenantStatusInput {
  tenantId: string;
  nextStatus: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  reason?: string;
}
