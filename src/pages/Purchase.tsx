import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { Modal } from '@/components/ui/modal';
import { useAuth } from '@/context/AuthContext';
import { getRolePermissions } from '@/lib/permissions';
import { PURCHASE_ORDERS } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';
import { Search, Plus, ShoppingCart, FileText, Building, IndianRupee, PackageCheck, Phone, CheckCircle2 } from 'lucide-react';

const statusVariant: Record<string, 'warning' | 'info' | 'default' | 'success' | 'secondary'> = {
  Draft: 'secondary',
  Confirmed: 'info',
  Dispatched: 'default',
  Received: 'success',
  Cancelled: 'warning',
};

const SUPPLIERS = [
  { id: 'S1', name: 'Gujarat Dairy Co-op', contact: '+91 98765 11111', category: 'Dairy', city: 'Anand, GJ' },
  { id: 'S2', name: 'Rajasthan Oils Ltd', contact: '+91 98765 22222', category: 'Oils', city: 'Jaipur, RJ' },
  { id: 'S3', name: 'Punjab Agro Mills', contact: '+91 98765 33333', category: 'Grains', city: 'Ludhiana, PB' },
  { id: 'S4', name: 'Kerala Spices Board', contact: '+91 98765 44444', category: 'Spices', city: 'Kochi, KL' },
];

type POItem = typeof PURCHASE_ORDERS[number];

export default function Purchase() {
  const { role } = useAuth();
  const perms = getRolePermissions(role);

  const [orders, setOrders] = useState<POItem[]>(PURCHASE_ORDERS);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedPO, setSelectedPO] = useState<POItem | null>(null);
  const [tab, setTab] = useState<'orders' | 'suppliers'>('orders');

  const [supplierInput, setSupplierInput] = useState(SUPPLIERS[0].name);
  const [amountInput, setAmountInput] = useState('250000');
  const [itemsInput, setItemsInput] = useState('4');

  const filtered = orders.filter(
    o =>
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.supplier.toLowerCase().includes(search.toLowerCase())
  );

  const totalSpend = orders.reduce((s, o) => s + o.amount, 0);
  const pendingCount = orders.filter(o => o.status !== 'Received').length;
  const receivedCount = orders.filter(o => o.status === 'Received').length;

  const createPO = () => {
    setOrders(prev => [
      {
        id: `PO00${prev.length + 1}`,
        supplier: supplierInput,
        amount: Number(amountInput) || 250000,
        status: 'Draft',
        date: '2024-12-04',
        items: Number(itemsInput) || 3,
      },
      ...prev,
    ]);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Procurement & Suppliers"
        description="Manage purchase orders, Goods Receipt Notes (GRN), and vendor partnerships"
        icon={ShoppingCart}
        actions={
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
              <button
                onClick={() => setTab('orders')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  tab === 'orders' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                Purchase Orders
              </button>
              <button
                onClick={() => setTab('suppliers')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  tab === 'suppliers' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                Suppliers ({SUPPLIERS.length})
              </button>
            </div>
            {tab === 'orders' && (
              <Button variant="accent" onClick={() => setShowForm(true)}>
                <Plus className="w-4 h-4" /> New Purchase Order
              </Button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Purchase Orders" value={orders.length} icon={ShoppingCart} tone="navy" />
        {perms.viewPricing ? (
          <StatCard label="Total Spend" value={formatCurrency(totalSpend)} icon={IndianRupee} tone="emerald" />
        ) : (
          <StatCard label="GRN Received" value={receivedCount} icon={CheckCircle2} tone="emerald" />
        )}
        <StatCard label="Open / In-Flight" value={pendingCount} icon={PackageCheck} tone="orange" />
        <StatCard label="Verified Suppliers" value={SUPPLIERS.length} icon={Building} tone="sky" />
      </div>

      {tab === 'orders' && (
        <>
          <Card>
            <CardContent className="p-4">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search PO number or supplier..."
                  className="pl-9"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="pb-3 border-b border-slate-100">
              <CardTitle className="text-base">Purchase Orders ({filtered.length})</CardTitle>
              <CardDescription>Progress orders through Confirmed → Dispatched → GRN Received</CardDescription>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="erp-table-th">PO Number</th>
                    <th className="erp-table-th">Supplier</th>
                    {perms.viewPricing && <th className="erp-table-th text-right">Amount</th>}
                    <th className="erp-table-th text-right">Line Items</th>
                    <th className="erp-table-th">Order Date</th>
                    <th className="erp-table-th">Status</th>
                    <th className="erp-table-th text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="erp-table-td font-mono font-semibold text-navy-900">{o.id}</td>
                      <td className="erp-table-td font-medium text-navy-900">{o.supplier}</td>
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
                          {o.status === 'Draft' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setOrders(prev => prev.map(p => p.id === o.id ? { ...p, status: 'Confirmed' } : p))}
                            >
                              Confirm
                            </Button>
                          )}
                          {o.status === 'Confirmed' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setOrders(prev => prev.map(p => p.id === o.id ? { ...p, status: 'Dispatched' } : p))}
                            >
                              Mark Dispatched
                            </Button>
                          )}
                          {o.status === 'Dispatched' && (
                            <Button
                              size="sm"
                              variant="accent"
                              onClick={() => setOrders(prev => prev.map(p => p.id === o.id ? { ...p, status: 'Received' } : p))}
                            >
                              Create GRN
                            </Button>
                          )}
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setSelectedPO(o)} title="View PO summary">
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
        </>
      )}

      {tab === 'suppliers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SUPPLIERS.map(s => {
            const supplierOrders = orders.filter(o => o.supplier === s.name);
            const supplierSpend = supplierOrders.reduce((acc, o) => acc + o.amount, 0);
            return (
              <Card key={s.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-base text-navy-900">{s.name}</p>
                      <Badge variant="orange">{s.category}</Badge>
                    </div>
                    <p className="text-xs text-slate-500">{s.city}</p>
                    <p className="text-sm text-slate-600 flex items-center gap-1.5 pt-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> {s.contact}
                    </p>
                  </div>
                  <div className="text-right">
                    {perms.viewPricing ? (
                      <>
                        <p className="text-xs text-slate-400">Total Billed</p>
                        <p className="text-base font-bold text-navy-900 tabular-nums">{formatCurrency(supplierSpend)}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{supplierOrders.length} PO(s)</p>
                      </>
                    ) : (
                      <>
                        <p className="text-xs text-slate-400">Orders Placed</p>
                        <p className="text-base font-bold text-navy-900 tabular-nums">{supplierOrders.length} PO(s)</p>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title="New Purchase Order"
        subtitle="Raise a procurement order with an approved supplier"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            <Button variant="accent" onClick={createPO}>Create PO</Button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-600">Supplier</label>
            <select value={supplierInput} onChange={e => setSupplierInput(e.target.value)} className="erp-select w-full mt-1">
              {SUPPLIERS.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          </div>
          <div className={`grid ${perms.viewPricing ? 'grid-cols-2' : 'grid-cols-1'} gap-3`}>
            <div>
              <label className="text-xs font-medium text-slate-600">Line Items</label>
              <Input type="number" value={itemsInput} onChange={e => setItemsInput(e.target.value)} className="mt-1" />
            </div>
            {perms.viewPricing && (
              <div>
                <label className="text-xs font-medium text-slate-600">Estimated Amount (₹)</label>
                <Input type="number" value={amountInput} onChange={e => setAmountInput(e.target.value)} className="mt-1" />
              </div>
            )}
          </div>
        </div>
      </Modal>

      <Modal
        open={!!selectedPO}
        onClose={() => setSelectedPO(null)}
        title={`Purchase Order ${selectedPO?.id || ''}`}
        subtitle={selectedPO ? `Supplier: ${selectedPO.supplier}` : ''}
        footer={<Button variant="outline" onClick={() => setSelectedPO(null)}>Close</Button>}
      >
        {selectedPO && (
          <div className="grid grid-cols-2 gap-3 text-sm">
            {perms.viewPricing ? (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500">Order Amount</p>
                <p className="font-bold text-navy-900 tabular-nums mt-0.5">{formatCurrency(selectedPO.amount)}</p>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500">Supplier</p>
                <p className="font-semibold text-navy-900 mt-0.5">{selectedPO.supplier}</p>
              </div>
            )}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500">Status</p>
              <div className="mt-1"><Badge variant={statusVariant[selectedPO.status] || 'default'}>{selectedPO.status}</Badge></div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500">Order Date</p>
              <p className="font-semibold text-navy-900 mt-0.5">{selectedPO.date}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500">Line Items</p>
              <p className="font-semibold text-navy-900 mt-0.5">{selectedPO.items} SKUs</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
