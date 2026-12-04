import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/ui/stat-card';
import { useAuth } from '@/context/AuthContext';
import { getRolePermissions, sanitizeActivityMessage } from '@/lib/permissions';
import {
  KPI_DATA, RECENT_ACTIVITY, BRANCHES, WAREHOUSES, PRODUCTS, TRANSFERS, ATTENDANCE, ROLE_NAV
} from '@/data/mockData';
import { formatCurrency, formatNumber } from '@/lib/utils';
import {
  Package, Boxes, Building2, TrendingUp, Truck, AlertTriangle, Users,
  Calendar, ArrowRight, Clock, ShieldAlert
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';

const salesTrend = [
  { month: 'Jul', sales: 1200000 },
  { month: 'Aug', sales: 1450000 },
  { month: 'Sep', sales: 1320000 },
  { month: 'Oct', sales: 1680000 },
  { month: 'Nov', sales: 1550000 },
  { month: 'Dec', sales: 1850000 },
];

const topProducts = [
  { name: 'Mustard Oil', value: 8200 },
  { name: 'Toor Dal', value: 6700 },
  { name: 'Mixed Pickle', value: 5400 },
  { name: 'Pure Ghee 1L', value: 4500 },
  { name: 'Turmeric 200g', value: 4100 },
];

const PIE_COLORS = ['#102a43', '#f97316', '#0ea5e9', '#10b981', '#8b5cf6'];

export default function Dashboard() {
  const { role } = useAuth();
  const perms = getRolePermissions(role);
  const allowedNav = role ? ROLE_NAV[role] : [];

  const [branchFilter, setBranchFilter] = useState('all');
  const [selectedDate, setSelectedDate] = useState('2024-12-04');

  const activeBranch = useMemo(
    () => BRANCHES.find(b => b.id === branchFilter),
    [branchFilter]
  );

  const branchWarehouses = useMemo(
    () => (branchFilter === 'all' ? WAREHOUSES : WAREHOUSES.filter(w => w.branchId === branchFilter)),
    [branchFilter]
  );

  const totalBranchStock = useMemo(
    () => branchWarehouses.reduce((sum, w) => sum + w.currentStock, 0),
    [branchWarehouses]
  );

  const displayedStockValue = activeBranch ? activeBranch.stockValue : KPI_DATA.totalStockValue;
  const displayedStockQty = branchFilter === 'all' ? KPI_DATA.totalStockQty : totalBranchStock;
  const branchShare = activeBranch
    ? activeBranch.stockValue / KPI_DATA.totalStockValue
    : 1;

  const displayedSales = Math.round(KPI_DATA.salesRevenue * branchShare);
  const branchAttendance = useMemo(() => {
    if (!activeBranch) {
      return { present: KPI_DATA.todayAttendance, total: KPI_DATA.totalEmployees };
    }
    const matching = ATTENDANCE.filter(a => a.branch === activeBranch.name);
    const present = matching.filter(a => a.status === 'Present' || a.status === 'Late').length;
    return { present, total: matching.length || 1 };
  }, [activeBranch]);

  const stockByWarehouse = useMemo(
    () =>
      branchWarehouses.map(w => ({
        name: w.name.split(' - ')[0],
        stock: w.currentStock,
        capacity: w.capacity,
      })),
    [branchWarehouses]
  );

  const scaledSalesTrend = useMemo(
    () =>
      salesTrend.map(pt => ({
        month: pt.month,
        sales: Math.round(pt.sales * branchShare),
      })),
    [branchShare]
  );

  const branchChartData = useMemo(() => {
    const total = BRANCHES.reduce((acc, b) => acc + b.stockValue, 0);
    return BRANCHES.map((b, i) => ({
      id: b.id,
      name: b.name.replace(' Branch', ''),
      value: b.stockValue,
      pct: Math.round((b.stockValue / total) * 100),
      color: PIE_COLORS[i % PIE_COLORS.length],
    }));
  }, []);

  const kpis = [
    {
      label: 'Total Stock Qty',
      value: formatNumber(displayedStockQty),
      icon: Boxes,
      tone: 'sky' as const,
      change: '+5.2%',
      changeTone: 'positive' as const,
      helper: 'vs last month',
      visible: true,
    },
    {
      label: 'Stock Value',
      value: formatCurrency(displayedStockValue),
      icon: TrendingUp,
      tone: 'emerald' as const,
      change: '+8.1%',
      changeTone: 'positive' as const,
      helper: 'valuation',
      visible: perms.viewStockValuation,
    },
    {
      label: 'Active SKUs',
      value: KPI_DATA.totalProducts,
      icon: Package,
      tone: 'purple' as const,
      change: '8 Categories',
      changeTone: 'neutral' as const,
      visible: true,
    },
    {
      label: 'Network Branches',
      value: activeBranch ? '1 Selected' : KPI_DATA.branches,
      icon: Building2,
      tone: 'indigo' as const,
      change: activeBranch ? activeBranch.type : '1 HQ • 4 Regional',
      changeTone: 'neutral' as const,
      visible: true,
    },
    {
      label: 'Sales Revenue',
      value: formatCurrency(displayedSales),
      icon: TrendingUp,
      tone: 'orange' as const,
      change: '+12.4%',
      changeTone: 'positive' as const,
      helper: 'MTD',
      visible: perms.viewRevenue,
    },
    {
      label: 'Pending Transfers',
      value: KPI_DATA.pendingTransfers,
      icon: Truck,
      tone: 'amber' as const,
      change: '2 In Pipeline',
      changeTone: 'neutral' as const,
      visible: true,
    },
    {
      label: 'Low Stock Alerts',
      value: KPI_DATA.lowStockProducts,
      icon: AlertTriangle,
      tone: 'red' as const,
      change: 'Action Needed',
      changeTone: 'negative' as const,
      visible: true,
    },
    {
      label: "Today's Attendance",
      value: `${branchAttendance.present}/${branchAttendance.total}`,
      icon: Users,
      tone: 'navy' as const,
      change: `${Math.round((branchAttendance.present / branchAttendance.total) * 100)}% Present`,
      changeTone: 'positive' as const,
      visible: true,
    },
  ].filter(k => k.visible);

  const pendingTransfersCount = TRANSFERS.filter(t => t.status !== 'Received').length;
  const lowStockItem = PRODUCTS.find(p => p.status === 'Low Stock');

  return (
    <div className="space-y-6">
      {/* Clean Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="erp-select"
            aria-label="Filter by branch"
          >
            <option value="all">All Branches</option>
            {BRANCHES.map(b => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>

          <div className="relative flex items-center">
            <Calendar className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="erp-select pl-9"
              aria-label="Select date"
            />
          </div>
        </div>

        {allowedNav.includes('reports') && (
          <Link to="/reports">
            <Button variant="outline" size="sm">
              View Reports <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        )}
      </div>

      {/* KPI Grid */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${kpis.length === 6 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-4`}>
        {kpis.map((kpi, i) => (
          <StatCard
            key={i}
            label={kpi.label}
            value={kpi.value}
            icon={kpi.icon}
            tone={kpi.tone}
            change={kpi.change}
            changeTone={kpi.changeTone}
            helper={kpi.helper}
          />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend - Confidential (Revenue) */}
        {perms.viewRevenue && (
          <Card>
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Sales Trend (Last 6 Months)</CardTitle>
                <CardDescription>Monthly revenue trajectory in INR</CardDescription>
              </div>
              <Badge variant="orange">+12.4% Dec</Badge>
            </CardHeader>
            <CardContent className="pt-2">
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={scaledSalesTrend} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.1)',
                    }}
                    formatter={(v: number) => [formatCurrency(v), 'Sales']}
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#f97316"
                    strokeWidth={2.5}
                    fill="url(#salesFill)"
                    dot={{ r: 4, fill: '#f97316', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Stock by Warehouse */}
        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Stock by Warehouse / Facility</CardTitle>
              <CardDescription>Current unit inventory across hubs</CardDescription>
            </div>
            <Badge variant="default">{branchWarehouses.length} Facilities</Badge>
          </CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={stockByWarehouse} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.1)',
                  }}
                  formatter={(v: number) => [formatNumber(v), 'Stock Units']}
                />
                <Bar dataKey="stock" fill="#102a43" radius={[6, 6, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Selling Products */}
        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Top Selling Products</CardTitle>
              <CardDescription>Highest moving SKUs by unit volume</CardDescription>
            </div>
            {allowedNav.includes('products') && (
              <Link to="/products" className="text-xs font-medium text-orange-600 hover:underline">
                View Catalog →
              </Link>
            )}
          </CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={topProducts} layout="vertical" margin={{ top: 4, right: 20, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={100}
                  tick={{ fontSize: 12, fill: '#334155', fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.1)',
                  }}
                  formatter={(v: number) => [formatNumber(v), 'Units Sold']}
                />
                <Bar dataKey="value" fill="#f97316" radius={[0, 6, 6, 0]} barSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Branch Performance - Confidential (Stock Valuation) */}
        {perms.viewStockValuation && (
          <Card>
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Branch Valuation Share</CardTitle>
                <CardDescription>Stock value distribution across 5 branches</CardDescription>
              </div>
              {allowedNav.includes('branches') && (
                <Link to="/branches" className="text-xs font-medium text-orange-600 hover:underline">
                  All Branches →
                </Link>
              )}
            </CardHeader>
            <CardContent className="pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="relative h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={branchChartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={56}
                        outerRadius={86}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {branchChartData.map((entry) => (
                          <Cell
                            key={entry.id}
                            fill={entry.color}
                            opacity={branchFilter === 'all' || branchFilter === entry.id ? 1 : 0.35}
                          />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v: number) => formatCurrency(v)} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      Total
                    </span>
                    <span className="text-sm font-bold text-navy-900 tabular-nums">
                      {formatCurrency(KPI_DATA.totalStockValue)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {branchChartData.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBranchFilter(branchFilter === b.id ? 'all' : b.id)}
                      className={`w-full flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                        branchFilter === b.id ? 'bg-orange-50 ring-1 ring-orange-200' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: b.color }}
                        />
                        <span className="text-xs font-medium text-slate-700 truncate">{b.name}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-semibold text-navy-900 tabular-nums">
                          {formatCurrency(b.value)}
                        </span>
                        <span className="text-[11px] text-slate-400 w-8 text-right tabular-nums">
                          {b.pct}%
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Bottom Activity & Operational Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Recent Activity</CardTitle>
              <CardDescription>Live feed of warehouse, order & workforce events</CardDescription>
            </div>
            <Badge variant="outline">{RECENT_ACTIVITY.length} Events</Badge>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-slate-100">
              {RECENT_ACTIVITY.map(act => (
                <div
                  key={act.id}
                  className="flex items-start gap-3.5 py-3 first:pt-1 last:pb-1 hover:bg-slate-50/70 -mx-2 px-2 rounded-lg transition-colors"
                >
                  <div
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      act.type === 'transfer'
                        ? 'bg-sky-50 text-sky-600'
                        : act.type === 'order'
                        ? 'bg-emerald-50 text-emerald-600'
                        : act.type === 'attendance'
                        ? 'bg-purple-50 text-purple-600'
                        : 'bg-orange-50 text-orange-600'
                    }`}
                  >
                    {act.type === 'transfer' ? (
                      <Truck className="h-4 w-4" />
                    ) : act.type === 'order' ? (
                      <Package className="h-4 w-4" />
                    ) : act.type === 'attendance' ? (
                      <Clock className="h-4 w-4" />
                    ) : (
                      <AlertTriangle className="h-4 w-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-navy-900">
                      {sanitizeActivityMessage(act.message, perms.viewRevenue)}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {act.user} • {act.time}
                    </p>
                  </div>
                  <Badge variant="outline" className="capitalize hidden sm:inline-flex">
                    {act.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-orange-500" />
              Operational Attention
            </CardTitle>
            <CardDescription>Items requiring follow-up today</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-red-800">Low Stock SKU</span>
                <Badge variant="destructive">Critical</Badge>
              </div>
              <p className="text-sm font-medium text-navy-900 mt-1">
                {lowStockItem?.name || 'Shreya Coconut Oil 500ml'}
              </p>
              <p className="text-xs text-red-700 mt-0.5">
                Only {lowStockItem?.stock ?? 320} units remaining across stores
              </p>
              {allowedNav.includes('inventory') && (
                <Link to="/inventory" className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline mt-2">
                  Inspect Stock <ArrowRight className="h-3 w-3" />
                </Link>
              )}
            </div>

            <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-800">Active Transfers</span>
                <Badge variant="warning">{pendingTransfersCount} Open</Badge>
              </div>
              <p className="text-xs text-amber-900 mt-1">
                Mother Depot → CNF Pune & Regional branches awaiting completion.
              </p>
              {allowedNav.includes('distribution') && (
                <Link to="/distribution" className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline mt-2">
                  Manage Dispatch <ArrowRight className="h-3 w-3" />
                </Link>
              )}
            </div>

            {(allowedNav.includes('sales') || allowedNav.includes('purchase') || allowedNav.includes('attendance')) && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-navy-800">Quick Actions</span>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2.5">
                  {allowedNav.includes('sales') && (
                    <Link to="/sales">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        Sales Orders
                      </Button>
                    </Link>
                  )}
                  {allowedNav.includes('purchase') && (
                    <Link to="/purchase">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        Purchase POs
                      </Button>
                    </Link>
                  )}
                  {allowedNav.includes('attendance') && !allowedNav.includes('sales') && (
                    <Link to="/attendance">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        Attendance
                      </Button>
                    </Link>
                  )}
                  {allowedNav.includes('gps') && !allowedNav.includes('purchase') && (
                    <Link to="/gps">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        GPS Tracking
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
