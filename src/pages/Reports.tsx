import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { useAuth } from '@/context/AuthContext';
import { getRolePermissions } from '@/lib/permissions';
import {
  BRANCHES, KPI_DATA, PRODUCTS, SALES_ORDERS, PURCHASE_ORDERS, ATTENDANCE, WAREHOUSES
} from '@/data/mockData';
import { formatCurrency, formatNumber } from '@/lib/utils';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import { Download, FileText, BarChart3, Boxes, TrendingUp, AlertTriangle, IndianRupee, Package, Truck } from 'lucide-react';

const reportTypes = [
  { id: 'inventory', label: 'Inventory / Stock' },
  { id: 'branch', label: 'Branch-wise Stock' },
  { id: 'sales', label: 'Sales' },
  { id: 'purchase', label: 'Purchase' },
  { id: 'lowstock', label: 'Low Stock' },
  { id: 'expiry', label: 'Near Expiry' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'gps', label: 'GPS Visits' },
];

const salesData = [
  { month: 'Jul', value: 12 },
  { month: 'Aug', value: 14.5 },
  { month: 'Sep', value: 13.2 },
  { month: 'Oct', value: 16.8 },
  { month: 'Nov', value: 15.5 },
  { month: 'Dec', value: 18.5 },
];

export default function Reports() {
  const { role } = useAuth();
  const perms = getRolePermissions(role);

  const [activeReport, setActiveReport] = useState('inventory');
  const [branchFilter, setBranchFilter] = useState('all');

  const handleExport = () => {
    const rows: Array<Array<string | number>> = [
      ['Report', 'Generated', 'Filter'],
      [activeReport, new Date().toISOString(), branchFilter],
      ['Metric', 'Value'],
      ['Total Stock Qty', KPI_DATA.totalStockQty],
      ['Active SKUs', KPI_DATA.totalProducts],
      ['Pending Transfers', KPI_DATA.pendingTransfers],
    ];
    if (perms.viewStockValuation) {
      rows.push(['Stock Value', KPI_DATA.totalStockValue]);
    }
    if (perms.viewRevenue) {
      rows.push(['Sales Revenue', KPI_DATA.salesRevenue]);
    }
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shreya-${activeReport}-report.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reportRows = (() => {
    if (activeReport === 'branch') {
      return BRANCHES.map(b => {
        const units = WAREHOUSES.filter(w => w.branchId === b.id).reduce((s, w) => s + w.currentStock, 0);
        return {
          col1: b.name,
          col2: b.location,
          col3: perms.viewStockValuation ? formatCurrency(b.stockValue) : `${formatNumber(units)} units`,
          status: b.type,
          variant: 'default' as const,
        };
      });
    }
    if (activeReport === 'sales') {
      return SALES_ORDERS.map(o => ({
        col1: `${o.id} — ${o.customer}`,
        col2: o.distributor,
        col3: perms.viewPricing ? formatCurrency(o.amount) : `${o.items} cartons`,
        status: o.status,
        variant: o.status === 'Delivered' ? ('success' as const) : ('orange' as const),
      }));
    }
    if (activeReport === 'purchase') {
      return PURCHASE_ORDERS.map(p => ({
        col1: `${p.id} — ${p.supplier}`,
        col2: `${p.items} items`,
        col3: perms.viewPricing ? formatCurrency(p.amount) : `${p.date}`,
        status: p.status,
        variant: p.status === 'Received' ? ('success' as const) : ('info' as const),
      }));
    }
    if (activeReport === 'attendance') {
      return ATTENDANCE.map(a => ({
        col1: a.name,
        col2: a.branch,
        col3: a.checkIn ? `In: ${a.checkIn}` : 'No Punch',
        status: a.status,
        variant: a.status === 'Present' ? ('success' as const) : ('warning' as const),
      }));
    }
    const list = activeReport === 'lowstock' ? PRODUCTS.filter(p => p.stock < 2500) : PRODUCTS.slice(0, 6);
    return list.map(p => ({
      col1: p.name,
      col2: p.category,
      col3: perms.viewStockValuation
        ? `${formatNumber(p.stock)} / ${formatCurrency(p.price * p.stock)}`
        : `${formatNumber(p.stock)} units`,
      status: p.status,
      variant: p.status === 'Active' ? ('success' as const) : ('destructive' as const),
    }));
  })();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Analytics & System"
        title="Reports & Business Intelligence"
        description="Generate cross-functional operational summaries and export CSV snapshots"
        icon={BarChart3}
        actions={
          <Button variant="accent" onClick={handleExport}>
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        }
      />

      {/* Report Type Pills */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {reportTypes.map(r => (
              <Button
                key={r.id}
                size="sm"
                variant={activeReport === r.id ? 'default' : 'outline'}
                onClick={() => setActiveReport(r.id)}
              >
                {r.label}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
            <select
              value={branchFilter}
              onChange={e => setBranchFilter(e.target.value)}
              className="erp-select"
              aria-label="Filter report by branch"
            >
              <option value="all">All Branches</option>
              {BRANCHES.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
            <input type="date" className="erp-select" defaultValue="2024-12-01" aria-label="From date" />
            <input type="date" className="erp-select" defaultValue="2024-12-04" aria-label="To date" />
          </div>
        </CardContent>
      </Card>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Stock Qty" value={formatNumber(KPI_DATA.totalStockQty)} icon={Boxes} tone="sky" />
        {perms.viewStockValuation ? (
          <StatCard label="Stock Value" value={formatCurrency(KPI_DATA.totalStockValue)} icon={IndianRupee} tone="navy" />
        ) : (
          <StatCard label="Active SKUs" value={KPI_DATA.totalProducts} icon={Package} tone="navy" />
        )}
        {perms.viewRevenue ? (
          <StatCard label="Sales Revenue" value={formatCurrency(KPI_DATA.salesRevenue)} icon={TrendingUp} tone="emerald" />
        ) : (
          <StatCard label="Pending Transfers" value={KPI_DATA.pendingTransfers} icon={Truck} tone="emerald" />
        )}
        <StatCard label="Low Stock SKUs" value={KPI_DATA.lowStockProducts} icon={AlertTriangle} tone="red" />
      </div>

      {/* Charts */}
      {perms.viewRevenue ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Sales Trend (₹ Lakhs)</CardTitle>
              <CardDescription>6-month consolidated revenue performance</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ResponsiveContainer width="100%" height={230}>
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="reportSalesFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                    formatter={(v: number) => [`₹${v}L`, 'Revenue']}
                  />
                  <Area type="monotone" dataKey="value" stroke="#f97316" strokeWidth={2.5} fill="url(#reportSalesFill)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Branch Stock Valuation (₹ Lakhs)</CardTitle>
              <CardDescription>Asset distribution by regional branch</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={BRANCHES.map(b => ({ name: b.name.split(' ')[0], value: b.stockValue / 100000 }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                    formatter={(v: number) => [`₹${v}L`, 'Valuation']}
                  />
                  <Bar dataKey="value" fill="#102a43" radius={[6, 6, 0, 0]} maxBarSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Warehouse Stock Units</CardTitle>
              <CardDescription>Physical inventory volume across facilities</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={WAREHOUSES.map(w => ({ name: w.name.split(' - ')[0], units: w.currentStock }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                    formatter={(v: number) => [formatNumber(v), 'Units']}
                  />
                  <Bar dataKey="units" fill="#102a43" radius={[6, 6, 0, 0]} maxBarSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Top Products by Stock Volume</CardTitle>
              <CardDescription>Available units across top SKUs</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={PRODUCTS.slice(0, 5).map(p => ({ name: p.name.replace('Shreya ', ''), units: p.stock }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                    formatter={(v: number) => [formatNumber(v), 'Units']}
                  />
                  <Bar dataKey="units" fill="#f97316" radius={[6, 6, 0, 0]} maxBarSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Preview Table */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="w-4 h-4 text-orange-500" />
            {reportTypes.find(r => r.id === activeReport)?.label} Report Preview
          </CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="erp-table-th">Item / Record</th>
                <th className="erp-table-th">Category / Context</th>
                <th className="erp-table-th text-right">
                  {perms.viewRevenue ? 'Metric / Value' : 'Quantity / Info'}
                </th>
                <th className="erp-table-th">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reportRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="erp-table-td font-semibold text-navy-900">{row.col1}</td>
                  <td className="erp-table-td text-slate-600">{row.col2}</td>
                  <td className="erp-table-td text-right font-medium tabular-nums">{row.col3}</td>
                  <td className="erp-table-td">
                    <Badge variant={row.variant}>{row.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
