import { Role } from '@/data/mockData';

export interface RoleFinancialPermissions {
  viewRevenue: boolean;
  viewStockValuation: boolean;
  viewPricing: boolean;
}

const ROLE_FINANCIAL_PERMISSIONS: Record<Role, RoleFinancialPermissions> = {
  CEO: {
    viewRevenue: true,
    viewStockValuation: true,
    viewPricing: true,
  },
  Admin: {
    viewRevenue: true,
    viewStockValuation: true,
    viewPricing: true,
  },
  'Branch Head': {
    viewRevenue: true,
    viewStockValuation: true,
    viewPricing: true,
  },
  HR: {
    viewRevenue: false,
    viewStockValuation: false,
    viewPricing: false,
  },
  'Warehouse Manager': {
    viewRevenue: false,
    viewStockValuation: false,
    viewPricing: false,
  },
  Distributor: {
    viewRevenue: false,
    viewStockValuation: false,
    viewPricing: false,
  },
  Employee: {
    viewRevenue: false,
    viewStockValuation: false,
    viewPricing: false,
  },
};

export function getRolePermissions(role: Role | null): RoleFinancialPermissions {
  if (!role) {
    return {
      viewRevenue: false,
      viewStockValuation: false,
      viewPricing: false,
    };
  }
  return ROLE_FINANCIAL_PERMISSIONS[role];
}

export function sanitizeActivityMessage(message: string, allowFinancials: boolean): string {
  if (allowFinancials) return message;
  // Strip currency values from shared activity notices for non-financial roles
  return message.replace(/\s*-\s*₹[\d,]+/g, '');
}
