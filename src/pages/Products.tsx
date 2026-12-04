import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { Modal } from '@/components/ui/modal';
import { useAuth } from '@/context/AuthContext';
import { getRolePermissions } from '@/lib/permissions';
import { PRODUCTS } from '@/data/mockData';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { Search, Plus, Edit, Eye, Package, CheckCircle2, AlertTriangle, Tags } from 'lucide-react';

type ProductItem = typeof PRODUCTS[number];

export default function Products() {
  const { role } = useAuth();
  const perms = getRolePermissions(role);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [products, setProducts] = useState<ProductItem[]>(PRODUCTS);
  const [showAdd, setShowAdd] = useState(false);
  const [viewing, setViewing] = useState<ProductItem | null>(null);
  const [editing, setEditing] = useState<ProductItem | null>(null);

  const [formName, setFormName] = useState('');
  const [formSku, setFormSku] = useState('');
  const [formCategory, setFormCategory] = useState('Dairy');
  const [formPrice, setFormPrice] = useState('');
  const [formStock, setFormStock] = useState('');

  const categories = useMemo(() => [...new Set(products.map(p => p.category))], [products]);

  const filtered = useMemo(
    () =>
      products.filter(p => {
        const matchSearch =
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.sku.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase());
        const matchCat = categoryFilter === 'all' || p.category === categoryFilter;
        return matchSearch && matchCat;
      }),
    [products, search, categoryFilter]
  );

  const openAdd = () => {
    setFormName('');
    setFormSku('');
    setFormCategory('Dairy');
    setFormPrice('');
    setFormStock('500');
    setShowAdd(true);
  };

  const openEdit = (p: ProductItem) => {
    setEditing(p);
    setFormName(p.name);
    setFormSku(p.sku);
    setFormCategory(p.category);
    setFormPrice(String(p.price));
    setFormStock(String(p.stock));
  };

  const handleSaveNew = () => {
    if (!formName.trim()) return;
    const stockNum = Number(formStock) || 500;
    const newItem: ProductItem = {
      id: `P${products.length + 1}`,
      name: formName.trim(),
      sku: formSku.trim() || `SKU-${products.length + 1}`,
      barcode: `89012345679${products.length}`,
      category: formCategory.trim() || 'General',
      unit: 'Unit',
      packSize: '12 pcs/carton',
      price: Number(formPrice) || 150,
      status: stockNum < 500 ? 'Low Stock' : 'Active',
      stock: stockNum,
    };
    setProducts(prev => [newItem, ...prev]);
    setShowAdd(false);
  };

  const handleSaveEdit = () => {
    if (!editing) return;
    const stockNum = Number(formStock) || 0;
    setProducts(prev =>
      prev.map(p =>
        p.id === editing.id
          ? {
              ...p,
              name: formName.trim() || p.name,
              sku: formSku.trim() || p.sku,
              category: formCategory.trim() || p.category,
              price: perms.viewPricing ? (Number(formPrice) || p.price) : p.price,
              stock: stockNum,
              status: stockNum < 500 ? 'Low Stock' : 'Active',
            }
          : p
      )
    );
    setEditing(null);
  };

  const totalUnits = products.reduce((s, p) => s + p.stock, 0);
  const lowCount = products.filter(p => p.status === 'Low Stock').length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Supply Chain"
        title="Product Master Catalog"
        description={
          perms.viewPricing
            ? 'Manage SKUs, packaging sizes, pricing, and stock status across Shreya Agro Foods Ltd.'
            : 'Manage SKUs, packaging sizes, and stock status across Shreya Agro Foods Ltd.'
        }
        icon={Package}
        actions={
          <Button variant="accent" onClick={openAdd}>
            <Plus className="w-4 h-4" /> Add Product
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total SKUs" value={products.length} icon={Package} tone="navy" />
        <StatCard
          label="Active Products"
          value={products.filter(p => p.status === 'Active').length}
          icon={CheckCircle2}
          tone="emerald"
        />
        <StatCard
          label="Low Stock SKUs"
          value={lowCount}
          icon={AlertTriangle}
          tone="red"
          changeTone={lowCount > 0 ? 'negative' : 'positive'}
          change={lowCount > 0 ? 'Restock soon' : 'All healthy'}
        />
        <StatCard
          label="Total Catalog Units"
          value={formatNumber(totalUnits)}
          icon={Tags}
          tone="orange"
          helper={`${categories.length} categories`}
        />
      </div>

      {/* Filter Bar */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search products by name, SKU, or category..."
              className="pl-9"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Button
              size="sm"
              variant={categoryFilter === 'all' ? 'default' : 'outline'}
              onClick={() => setCategoryFilter('all')}
            >
              All ({products.length})
            </Button>
            {categories.map(cat => (
              <Button
                key={cat}
                size="sm"
                variant={categoryFilter === cat ? 'default' : 'outline'}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Catalog Table */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="text-base">Product Catalog ({filtered.length})</CardTitle>
          <CardDescription>
            {perms.viewPricing
              ? 'Unit prices in INR with carton pack configurations'
              : 'Carton pack configurations and current inventory levels'}
          </CardDescription>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="erp-table-th">Product Name</th>
                <th className="erp-table-th">SKU / Barcode</th>
                <th className="erp-table-th">Category</th>
                <th className="erp-table-th">Pack & Unit</th>
                {perms.viewPricing && <th className="erp-table-th text-right">Unit Price</th>}
                <th className="erp-table-th text-right">Stock</th>
                <th className="erp-table-th">Status</th>
                <th className="erp-table-th text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="erp-table-td font-semibold text-navy-900">{p.name}</td>
                  <td className="erp-table-td">
                    <div className="font-mono text-xs font-semibold text-slate-700">{p.sku}</div>
                    <div className="font-mono text-[11px] text-slate-400">{p.barcode}</div>
                  </td>
                  <td className="erp-table-td">
                    <Badge variant="outline">{p.category}</Badge>
                  </td>
                  <td className="erp-table-td text-slate-600">
                    <div>{p.packSize}</div>
                    <div className="text-xs text-slate-400">Unit: {p.unit}</div>
                  </td>
                  {perms.viewPricing && (
                    <td className="erp-table-td text-right font-semibold text-navy-900 tabular-nums">
                      {formatCurrency(p.price)}
                    </td>
                  )}
                  <td className="erp-table-td text-right font-medium tabular-nums">
                    {formatNumber(p.stock)}
                  </td>
                  <td className="erp-table-td">
                    <Badge variant={p.status === 'Active' ? 'success' : 'destructive'}>
                      {p.status}
                    </Badge>
                  </td>
                  <td className="erp-table-td text-right">
                    <div className="inline-flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => setViewing(p)}
                        title="View product details"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => openEdit(p)}
                        title="Edit product"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add / Edit Modal */}
      <Modal
        open={showAdd || !!editing}
        onClose={() => { setShowAdd(false); setEditing(null); }}
        title={editing ? `Edit ${editing.name}` : 'Add New Product'}
        subtitle={editing ? 'Update SKU details and stock threshold' : 'Create a new SKU in the catalog'}
        footer={
          <>
            <Button variant="outline" onClick={() => { setShowAdd(false); setEditing(null); }}>
              Cancel
            </Button>
            <Button variant="accent" onClick={editing ? handleSaveEdit : handleSaveNew}>
              {editing ? 'Save Changes' : 'Add Product'}
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-600">Product Name</label>
            <Input value={formName} onChange={e => setFormName(e.target.value)} placeholder="e.g., Shreya Mustard Oil 5L" className="mt-1" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600">SKU Code</label>
              <Input value={formSku} onChange={e => setFormSku(e.target.value)} placeholder="SMO-5L" className="mt-1" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600">Category</label>
              <Input value={formCategory} onChange={e => setFormCategory(e.target.value)} placeholder="Oils" className="mt-1" />
            </div>
          </div>
          <div className={`grid ${perms.viewPricing ? 'grid-cols-2' : 'grid-cols-1'} gap-3`}>
            {perms.viewPricing && (
              <div>
                <label className="text-xs font-medium text-slate-600">Unit Price (₹)</label>
                <Input type="number" value={formPrice} onChange={e => setFormPrice(e.target.value)} placeholder="650" className="mt-1" />
              </div>
            )}
            <div>
              <label className="text-xs font-medium text-slate-600">Stock Qty</label>
              <Input type="number" value={formStock} onChange={e => setFormStock(e.target.value)} placeholder="500" className="mt-1" />
            </div>
          </div>
        </div>
      </Modal>

      {/* View Modal */}
      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing?.name || ''}
        subtitle={viewing ? `${viewing.sku} • Barcode ${viewing.barcode}` : ''}
        footer={<Button variant="outline" onClick={() => setViewing(null)}>Close</Button>}
      >
        {viewing && (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500">Category</p>
              <p className="font-semibold text-navy-900 mt-0.5">{viewing.category}</p>
            </div>
            {perms.viewPricing ? (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500">Unit Price</p>
                <p className="font-semibold text-navy-900 mt-0.5 tabular-nums">{formatCurrency(viewing.price)}</p>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-xs text-slate-500">Status</p>
                <div className="mt-1">
                  <Badge variant={viewing.status === 'Active' ? 'success' : 'destructive'}>{viewing.status}</Badge>
                </div>
              </div>
            )}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500">Pack Size</p>
              <p className="font-semibold text-navy-900 mt-0.5">{viewing.packSize}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500">Current Stock</p>
              <p className="font-semibold text-navy-900 mt-0.5 tabular-nums">{formatNumber(viewing.stock)} ({viewing.unit})</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
