import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { useAuth } from '@/context/AuthContext';
import { getRolePermissions } from '@/lib/permissions';
import { BRANCHES, WAREHOUSES, EMPLOYEES } from '@/data/mockData';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { Building2, MapPin, Warehouse, TrendingUp, Users, Boxes } from 'lucide-react';

export default function Branches() {
  const { role } = useAuth();
  const perms = getRolePermissions(role);

  const totalValuation = BRANCHES.reduce((s, b) => s + b.stockValue, 0);
  const totalNetworkUnits = WAREHOUSES.reduce((s, w) => s + w.currentStock, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Supply Chain"
        title="Branch Network"
        description="Regional headquarters and branch offices across Maharashtra under Shreya Agro Foods Ltd."
        icon={Building2}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Branches" value={BRANCHES.length} icon={Building2} tone="navy" change="1 HQ • 4 Regional" />
        {perms.viewStockValuation ? (
          <StatCard label="Combined Valuation" value={formatCurrency(totalValuation)} icon={TrendingUp} tone="emerald" />
        ) : (
          <StatCard label="Network Stock Units" value={formatNumber(totalNetworkUnits)} icon={Boxes} tone="emerald" />
        )}
        <StatCard label="Linked Warehouses" value={WAREHOUSES.length} icon={Warehouse} tone="orange" />
        <StatCard label="Assigned Staff" value={EMPLOYEES.length} icon={Users} tone="sky" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {BRANCHES.map(b => {
          const linkedWh = WAREHOUSES.filter(w => w.branchId === b.id);
          const whUnits = linkedWh.reduce((s, w) => s + w.currentStock, 0);
          const staffCount = EMPLOYEES.filter(e => e.branch === b.name).length;
          const sharePct = Math.round((b.stockValue / totalValuation) * 100);
          return (
            <Card key={b.id} className="hover:shadow-md transition-all duration-200 border-t-2 border-t-navy-700">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-navy-50 text-navy-800 ring-1 ring-navy-200/70">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{b.name}</CardTitle>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" /> {b.location}
                      </p>
                    </div>
                  </div>
                  <Badge variant={b.type === 'HQ' ? 'default' : 'orange'}>{b.type}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  {perms.viewStockValuation ? (
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[11px] text-slate-500">Stock Value</p>
                      <p className="font-bold text-navy-900 tabular-nums mt-0.5">{formatCurrency(b.stockValue)}</p>
                    </div>
                  ) : (
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[11px] text-slate-500">Stock Units</p>
                      <p className="font-bold text-navy-900 tabular-nums mt-0.5">{formatNumber(whUnits)}</p>
                    </div>
                  )}
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-[11px] text-slate-500">Staff / Facilities</p>
                    <p className="font-bold text-navy-900 tabular-nums mt-0.5">
                      {staffCount} Staff • {linkedWh.length} WH
                    </p>
                  </div>
                </div>

                {perms.viewStockValuation && (
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500">Network Valuation Share</span>
                      <span className="font-semibold text-navy-900 tabular-nums">{sharePct}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500 rounded-full" style={{ width: `${sharePct}%` }} />
                    </div>
                  </div>
                )}

                {linkedWh.length > 0 && (
                  <div className="pt-1 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {linkedWh.map(w => (
                      <Badge key={w.id} variant="outline" className="text-[11px]">
                        {w.name}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Summary Table */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="text-base">
            {perms.viewStockValuation ? 'Branch Valuation Summary' : 'Branch Operations Summary'}
          </CardTitle>
          <CardDescription>
            {perms.viewStockValuation
              ? 'Comparative overview of branch stock value and facilities'
              : 'Comparative overview of branch stock units and facilities'}
          </CardDescription>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="erp-table-th">Branch</th>
                <th className="erp-table-th">Type</th>
                <th className="erp-table-th">Location</th>
                <th className="erp-table-th text-right">Stock Units</th>
                {perms.viewStockValuation && <th className="erp-table-th text-right">Stock Value</th>}
                {perms.viewStockValuation && <th className="erp-table-th text-right">Share</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {BRANCHES.map(b => {
                const whUnits = WAREHOUSES.filter(w => w.branchId === b.id).reduce((s, w) => s + w.currentStock, 0);
                const sharePct = Math.round((b.stockValue / totalValuation) * 100);
                return (
                  <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="erp-table-td font-semibold text-navy-900">{b.name}</td>
                    <td className="erp-table-td">
                      <Badge variant={b.type === 'HQ' ? 'default' : 'secondary'}>{b.type}</Badge>
                    </td>
                    <td className="erp-table-td text-slate-600">{b.location}</td>
                    <td className="erp-table-td text-right tabular-nums">{formatNumber(whUnits)}</td>
                    {perms.viewStockValuation && (
                      <td className="erp-table-td text-right font-semibold text-navy-900 tabular-nums">
                        {formatCurrency(b.stockValue)}
                      </td>
                    )}
                    {perms.viewStockValuation && (
                      <td className="erp-table-td text-right tabular-nums text-slate-500">{sharePct}%</td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
