import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { Modal } from '@/components/ui/modal';
import { useAuth } from '@/context/AuthContext';
import { getRolePermissions } from '@/lib/permissions';
import { SALES_ORDERS } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';
import { Search, Plus, ShoppingBag, FileText, IndianRupee, CheckCircle2, Clock, Package } from 'lucide-react';

const statusVariant: Record<string, 'secondary' | 'info' | 'default' | 'success' | 'warning' | 'orange'> = {
  Draft: 'secondary',
  Confirmed: 'info',
  Packed: 'default',
  Dispatched: 'orange',
  Delivered: 'success',
  Cancelled: 'warning',
};

type SalesOrder = typeof SALES_ORDERS[number];

export default function Sales() {
  const { role } = useAuth();
  const perms = getRolePermissions(role);

  const [orders, setOrders] = useState<SalesOrder[]>(SALES_ORDERS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [viewing, setViewing] = useState<SalesOrder | null>(null);

  const [customerInput, setCustomerInput] = useState('');
  const [distInput, setDistInput] = useState('Sneha Desai');
  const [amountInput, setAmountInput] = useState('65000');
  const [itemsInput, setItemsInput] = useState('6');

  const filtered = useMemo(
    () =>
      orders.filter(o => {
        const matchSearch =
          o.id.toLowerCase().includes(search.toLowerCase()) ||
          o.customer.toLowerCase().includes(search.toLowerCase()) ||
          o.distributor.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === 'all' || o.status === statusFilter;
        return matchSearch && matchStatus;
      }),
    [orders, search, statusFilter]
  );

  const nextStatus: Record<string, string> = {
    Draft: 'Confirmed',
    Confirmed: 'Packed',
    Packed: 'Dispatched',
    Dispatched: 'Delivered',
  };

  const createOrder = () => {
    setOrders(prev => [
      {
        id: `SO00${prev.length + 1}`,
        customer: customerInput.trim() || 'Metro Kirana Mart',
        distributor: distInput.trim() || 'Sneha Desai',
        amount: Number(amountInput) || 65000,
        status: 'Draft',
        date: '2024-12-04',
        items: Number(itemsInput) || 6,
      },
      ...prev,
    ]);
    setCustomerInput('');
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Sales & Order Fulfillment"
        description="Track distributor and retail orders from draft to doorstep delivery"
        icon={ShoppingBag}
        actions={
          <Button variant="accent" onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4" /> New Sales Order
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Orders" value={orders.length} icon={ShoppingBag} tone="navy" />
        {perms.viewRevenue ? (
          <StatCard
            label="Order Revenue"
            value={formatCurrency(orders.reduce((s, o) => s + o.amount, 0))}
            icon={IndianRupee}
            tone="emerald"
            change="+12.4%"
            changeTone="positive"
          />
        ) : (
          <StatCard
            label="Total Cartons"
            value={orders.reduce((s, o) => s + o.items, 0)}
            icon={Package}
            tone="emerald"
          />
        )}
        <StatCard
          label="Delivered"
          value={orders.filter(o => o.status === 'Delivered').length}
          icon={CheckCircle2}
          tone="sky"
        />
        <StatCard
          label="In Pipeline"
          value={orders.filter(o => !['Delivered', 'Cancelled'].includes(o.status)).length}
          icon={Clock}
          tone="orange"
        />
      </div>

      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search order ID, retailer, or distributor..."
              className="pl-9"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['all', 'Draft', 'Confirmed', 'Packed', 'Dispatched', 'Delivered'].map(st => (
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
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="text-base">Sales Orders ({filtered.length})</CardTitle>
          <CardDescription>Click workflow actions to advance order fulfillment stage</CardDescription>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="erp-table-th">Order ID</th>
                <th className="erp-table-th">Customer / Retailer</th>
                <th className="erp-table-th">Distributor</th>
                {perms.viewPricing && <th className="erp-table-th text-right">Amount</th>}
                <th className="erp-table-th text-right">Items</th>
                <th className="erp-table-th">Date</th>
                <th className="erp-table-th">Status</th>
                <th className="erp-table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(o => (
                <tr key={o.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="erp-table-td font-mono font-semibold text-navy-900">{o.id}</td>
                  <td className="erp-table-td font-medium text-navy-900">{o.customer}</td>
                  <td className="erp-table-td text-slate-600">{o.distributor}</td>
                  {perms.viewPricing && (
                    <td className="erp-table-td text-right font-semibold text-navy-900 tabular-nums">
                      {formatCurrency(o.amount)}
                    </td>
                  )}
                  <td className="erp-table-td text-right tabular-nums text-slate-600">{o.items}</td>
                  <td className="erp-table-td tabular-nums text-slate-500">{o.date}</td>
                  <td className="erp-table-td">
                    <Badge variant={statusVariant[o.status] || 'default'}>{o.status}</Badge>
                  </td>
                  <td className="erp-table-td text-right">
                    <div className="inline-flex items-center gap-1.5">
                      {nextStatus[o.status] && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setOrders(prev => prev.map(p => p.id === o.id ? { ...p, status: nextStatus[o.status] } : p))}
                        >
                          → {nextStatus[o.status]}
                        </Button>
                      )}
                      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setViewing(o)} title="View order details">
                        <FileText className="w-4 h-4" />
                      </Button>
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
        title="New Sales Order"
        subtitle="Create a retail or distributor sales order"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            <Button variant="accent" onClick={createOrder}>Create Order</Button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-600">Customer / Retailer Name</label>
            <Input value={customerInput} onChange={e => setCustomerInput(e.target.value)} placeholder="e.g., Fresh Mart - Nashik" className="mt-1" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Assigned Distributor</label>
            <Input value={distInput} onChange={e => setDistInput(e.target.value)} className="mt-1" />
          </div>
          <div className={`grid ${perms.viewPricing ? 'grid-cols-2' : 'grid-cols-1'} gap-3`}>
            {perms.viewPricing && (
              <div>
                <label className="text-xs font-medium text-slate-600">Order Amount (₹)</label>
                <Input type="number" value={amountInput} onChange={e => setAmountInput(e.target.value)} className="mt-1" />
              </div>
            )}
            <div>
              <label className="text-xs font-medium text-slate-600">Line Items</label>
              <Input type="number" value={itemsInput} onChange={e => setItemsInput(e.target.value)} className="mt-1" />
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={`Order Summary — ${viewing?.id || ''}`}
        subtitle={viewing ? `${viewing.customer} • via ${viewing.distributor}` : ''}
        footer={<Button variant="outline" onClick={() => setViewing(null)}>Close</Button>}
      >
        {viewing && (
          <div className="grid grid-cols-2 gap-3 text-sm">
            {perms.viewPricing ? (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500">Total Amount</p>
                <p className="font-bold text-navy-900 tabular-nums mt-0.5">{formatCurrency(viewing.amount)}</p>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500">Distributor</p>
                <p className="font-semibold text-navy-900 mt-0.5">{viewing.distributor}</p>
              </div>
            )}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500">Order Status</p>
              <div className="mt-1"><Badge variant={statusVariant[viewing.status] || 'default'}>{viewing.status}</Badge></div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500">Order Date</p>
              <p className="font-semibold text-navy-900 mt-0.5">{viewing.date}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500">Items Count</p>
              <p className="font-semibold text-navy-900 mt-0.5">{viewing.items} cartons</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
