import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { Modal } from '@/components/ui/modal';
import { TRANSFERS, WAREHOUSES } from '@/data/mockData';
import { formatNumber } from '@/lib/utils';
import { Truck, Plus, CheckCircle, ArrowRight, Clock, PackageCheck, Send } from 'lucide-react';

const statusVariant: Record<string, 'warning' | 'info' | 'default' | 'success' | 'destructive' | 'orange'> = {
  Pending: 'warning',
  Approved: 'info',
  Dispatched: 'default',
  'In Transit': 'orange',
  Received: 'success',
  Rejected: 'destructive',
};

export default function Distribution() {
  const [transfers, setTransfers] = useState(TRANSFERS);
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);

  const [fromWh, setFromWh] = useState(WAREHOUSES[0]?.name || '');
  const [toWh, setToWh] = useState(WAREHOUSES[1]?.name || '');
  const [productsText, setProductsText] = useState('');
  const [qtyText, setQtyText] = useState('150');

  const updateStatus = (id: string, status: string) => {
    setTransfers(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  const filtered = useMemo(
    () => (statusFilter === 'all' ? transfers : transfers.filter(t => t.status === statusFilter)),
    [transfers, statusFilter]
  );

  const createTransfer = () => {
    setTransfers(prev => [
      {
        id: `TR00${prev.length + 1}`,
        from: fromWh,
        to: toWh,
        products: productsText.trim() || 'Mustard Oil 1L (150)',
        qty: Number(qtyText) || 150,
        status: 'Pending',
        date: '2024-12-04',
        requestedBy: 'Operations Desk',
      },
      ...prev,
    ]);
    setProductsText('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Distribution & Stock Transfers"
        description="End-to-end inter-warehouse replenishment from Mother Depot to Distributor Hubs"
        icon={Truck}
        actions={
          <Button variant="accent" onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4" /> New Transfer Request
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Transfers" value={transfers.length} icon={Truck} tone="navy" />
        <StatCard
          label="Pending Approval"
          value={transfers.filter(t => t.status === 'Pending').length}
          icon={Clock}
          tone="amber"
        />
        <StatCard
          label="Active In Transit"
          value={transfers.filter(t => t.status === 'In Transit' || t.status === 'Dispatched').length}
          icon={Send}
          tone="orange"
        />
        <StatCard
          label="Completed"
          value={transfers.filter(t => t.status === 'Received').length}
          icon={PackageCheck}
          tone="emerald"
        />
      </div>

      {/* Network Nodes Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {WAREHOUSES.map(w => (
          <Card key={w.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <Badge variant="outline" className="text-[10px] mb-2">{w.type}</Badge>
              <p className="font-semibold text-sm text-navy-900 truncate">{w.name.split(' - ')[0]}</p>
              <p className="text-xl font-bold text-orange-600 mt-1.5 tabular-nums">
                {formatNumber(w.currentStock)}
              </p>
              <p className="text-[11px] text-slate-400">units on hand</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Transfers Table */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-3 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <CardTitle className="text-base">Stock Transfers ({filtered.length})</CardTitle>
            <CardDescription>Advance transfer stages from approval through receipt</CardDescription>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['all', 'Pending', 'Approved', 'Dispatched', 'In Transit', 'Received'].map(st => (
              <Button
                key={st}
                size="sm"
                variant={statusFilter === st ? 'default' : 'outline'}
                onClick={() => setStatusFilter(st)}
              >
                {st === 'all' ? 'All' : st}
              </Button>
            ))}
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="erp-table-th">Transfer ID</th>
                <th className="erp-table-th">Route (From → To)</th>
                <th className="erp-table-th">Manifest</th>
                <th className="erp-table-th text-right">Qty</th>
                <th className="erp-table-th">Date</th>
                <th className="erp-table-th">Status</th>
                <th className="erp-table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(t => (
                <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="erp-table-td font-mono font-semibold text-navy-900">{t.id}</td>
                  <td className="erp-table-td">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-medium text-navy-900">{t.from}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      <span className="text-slate-600">{t.to}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">Requested by {t.requestedBy}</p>
                  </td>
                  <td className="erp-table-td max-w-[220px] truncate text-slate-600">{t.products}</td>
                  <td className="erp-table-td text-right font-semibold tabular-nums">{formatNumber(t.qty)}</td>
                  <td className="erp-table-td text-slate-500 tabular-nums">{t.date}</td>
                  <td className="erp-table-td">
                    <Badge variant={statusVariant[t.status] || 'default'}>{t.status}</Badge>
                  </td>
                  <td className="erp-table-td text-right">
                    <div className="inline-flex gap-1">
                      {t.status === 'Pending' && (
                        <Button size="sm" variant="outline" onClick={() => updateStatus(t.id, 'Approved')}>
                          Approve
                        </Button>
                      )}
                      {t.status === 'Approved' && (
                        <Button size="sm" variant="outline" onClick={() => updateStatus(t.id, 'Dispatched')}>
                          Dispatch
                        </Button>
                      )}
                      {t.status === 'Dispatched' && (
                        <Button size="sm" variant="outline" onClick={() => updateStatus(t.id, 'In Transit')}>
                          In Transit
                        </Button>
                      )}
                      {t.status === 'In Transit' && (
                        <Button size="sm" variant="accent" onClick={() => updateStatus(t.id, 'Received')}>
                          <CheckCircle className="w-3.5 h-3.5" /> Receive
                        </Button>
                      )}
                      {t.status === 'Received' && (
                        <span className="text-xs font-medium text-emerald-600">Completed</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title="New Stock Transfer Request"
        subtitle="Dispatch inventory between warehouse tiers"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            <Button variant="accent" onClick={createTransfer}>Create Request</Button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-600">Source Warehouse</label>
            <select value={fromWh} onChange={e => setFromWh(e.target.value)} className="erp-select w-full mt-1">
              {WAREHOUSES.map(w => <option key={w.id} value={w.name}>{w.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Destination Warehouse</label>
            <select value={toWh} onChange={e => setToWh(e.target.value)} className="erp-select w-full mt-1">
              {WAREHOUSES.map(w => <option key={w.id} value={w.name}>{w.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Products Manifest</label>
            <Input
              value={productsText}
              onChange={e => setProductsText(e.target.value)}
              placeholder="e.g., Shreya Pure Ghee 1L (100)"
              className="mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Total Units</label>
            <Input
              type="number"
              value={qtyText}
              onChange={e => setQtyText(e.target.value)}
              placeholder="150"
              className="mt-1"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
