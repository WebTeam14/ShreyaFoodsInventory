import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { INVENTORY, WAREHOUSES } from '@/data/mockData';
import { formatNumber } from '@/lib/utils';
import { Search, AlertTriangle, Package, Boxes, CheckCircle2, Truck, Plus, Minus } from 'lucide-react';

type StatusFilter = 'all' | 'low' | 'expiry' | 'healthy';

export default function Inventory() {
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [inventory, setInventory] = useState(INVENTORY);

  const isNearExpiry = (exp: string) => {
    const expDate = new Date(exp);
    const refNow = new Date('2024-12-04');
    const days = (expDate.getTime() - refNow.getTime()) / (1000 * 60 * 60 * 24);
    return days < 210;
  };

  const lowStockCount = useMemo(() => inventory.filter(i => i.available < 500).length, [inventory]);
  const nearExpiryCount = useMemo(() => inventory.filter(i => isNearExpiry(i.exp)).length, [inventory]);
  const totalAvailable = useMemo(() => inventory.reduce((s, i) => s + i.available, 0), [inventory]);
  const totalInTransit = useMemo(() => inventory.reduce((s, i) => s + i.inTransit, 0), [inventory]);

  const filtered = useMemo(() => {
    return inventory.filter(item => {
      const matchSearch =
        item.productName.toLowerCase().includes(search.toLowerCase()) ||
        item.sku.toLowerCase().includes(search.toLowerCase()) ||
        item.batch.toLowerCase().includes(search.toLowerCase());
      const matchLoc = locationFilter === 'all' || item.locationId === locationFilter;
      const matchStatus =
        statusFilter === 'all'
          ? true
          : statusFilter === 'low'
          ? item.available < 500
          : statusFilter === 'expiry'
          ? isNearExpiry(item.exp)
          : item.available >= 500;
      return matchSearch && matchLoc && matchStatus;
    });
  }, [inventory, search, locationFilter, statusFilter]);

  const adjustStock = (id: string, delta: number) => {
    setInventory(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        const nextPhysical = Math.max(item.reserved, item.physical + delta);
        return {
          ...item,
          physical: nextPhysical,
          available: Math.max(0, nextPhysical - item.reserved),
        };
      })
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Supply Chain"
        title="Inventory & Batch Stock"
        description="Real-time physical, reserved, damaged, and transit quantities across facilities"
        icon={Boxes}
      />

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Available Units"
          value={formatNumber(totalAvailable)}
          icon={CheckCircle2}
          tone="emerald"
          change={`${inventory.length} Batches`}
          changeTone="positive"
        />
        <StatCard
          label="In Transit Stock"
          value={formatNumber(totalInTransit)}
          icon={Truck}
          tone="sky"
          change="Active Routes"
        />
        <StatCard
          label="Low Stock Alerts"
          value={lowStockCount}
          icon={AlertTriangle}
          tone="red"
          change={lowStockCount > 0 ? 'Below 500 units' : 'Healthy'}
          changeTone={lowStockCount > 0 ? 'negative' : 'positive'}
        />
        <StatCard
          label="Near Expiry Batches"
          value={nearExpiryCount}
          icon={Package}
          tone="amber"
          change="Within 6–7 months"
          changeTone="neutral"
        />
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search by product name, SKU, or batch..."
              className="pl-9"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select
            value={locationFilter}
            onChange={e => setLocationFilter(e.target.value)}
            className="erp-select md:w-56"
            aria-label="Filter by warehouse location"
          >
            <option value="all">All Locations</option>
            {WAREHOUSES.map(w => (
              <option key={w.id} value={w.id}>{w.name}</option>
            ))}
          </select>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'healthy', label: 'Healthy' },
                { id: 'low', label: 'Low Stock' },
                { id: 'expiry', label: 'Near Expiry' },
              ] as const
            ).map(tab => (
              <Button
                key={tab.id}
                size="sm"
                variant={statusFilter === tab.id ? 'default' : 'outline'}
                onClick={() => setStatusFilter(tab.id)}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">Stock Ledger ({filtered.length})</CardTitle>
            <CardDescription>Click + / - to simulate quick stock count adjustments</CardDescription>
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="erp-table-th">Product & SKU</th>
                <th className="erp-table-th">Facility</th>
                <th className="erp-table-th text-right">Physical</th>
                <th className="erp-table-th text-right">Reserved</th>
                <th className="erp-table-th text-right">Available</th>
                <th className="erp-table-th text-right">Damaged</th>
                <th className="erp-table-th text-right">In Transit</th>
                <th className="erp-table-th">Batch / Expiry</th>
                <th className="erp-table-th">Status</th>
                <th className="erp-table-th text-right">Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(item => {
                const low = item.available < 500;
                const expSoon = isNearExpiry(item.exp);
                return (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="erp-table-td">
                      <p className="font-semibold text-navy-900">{item.productName}</p>
                      <span className="inline-block mt-0.5 font-mono text-[11px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                        {item.sku}
                      </span>
                    </td>
                    <td className="erp-table-td text-slate-600">{item.location}</td>
                    <td className="erp-table-td text-right tabular-nums">{formatNumber(item.physical)}</td>
                    <td className="erp-table-td text-right tabular-nums text-slate-500">{formatNumber(item.reserved)}</td>
                    <td className="erp-table-td text-right font-semibold text-navy-900 tabular-nums">
                      {formatNumber(item.available)}
                    </td>
                    <td className="erp-table-td text-right tabular-nums text-red-600">{item.damaged}</td>
                    <td className="erp-table-td text-right tabular-nums text-sky-600 font-medium">{item.inTransit}</td>
                    <td className="erp-table-td">
                      <div className="text-xs">
                        <span className="font-mono font-medium text-slate-700">{item.batch}</span>
                        <div className={expSoon ? 'text-amber-700 font-medium mt-0.5' : 'text-slate-400 mt-0.5'}>
                          Exp: {item.exp}
                        </div>
                      </div>
                    </td>
                    <td className="erp-table-td">
                      <div className="flex flex-wrap gap-1">
                        <Badge variant={low ? 'destructive' : 'success'}>
                          {low ? 'Low Stock' : 'Healthy'}
                        </Badge>
                        {expSoon && <Badge variant="warning">Near Expiry</Badge>}
                      </div>
                    </td>
                    <td className="erp-table-td text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-7 w-7"
                          onClick={() => adjustStock(item.id, -50)}
                          title="Remove 50 units"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-7 w-7"
                          onClick={() => adjustStock(item.id, 50)}
                          title="Add 50 units"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-4 py-10 text-center text-sm text-slate-400">
                    No inventory records match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
