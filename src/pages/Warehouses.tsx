import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { WAREHOUSES, BRANCHES } from '@/data/mockData';
import { formatNumber } from '@/lib/utils';
import { Warehouse, MapPin, Package, TrendingUp, ArrowRight, Layers } from 'lucide-react';

export default function Warehouses() {
  const [selected, setSelected] = useState<string>(WAREHOUSES[0]?.id || '');

  const totalCapacity = WAREHOUSES.reduce((s, w) => s + w.capacity, 0);
  const totalStock = WAREHOUSES.reduce((s, w) => s + w.currentStock, 0);
  const overallUtil = Math.round((totalStock / totalCapacity) * 100);
  const selectedWh = WAREHOUSES.find(w => w.id === selected);
  const selectedBranch = selectedWh ? BRANCHES.find(b => b.id === selectedWh.branchId) : null;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Supply Chain"
        title="Warehouses & Storage Network"
        description="Capacity monitoring across Mother Depot, CNF, SSF, Distributor Hub, and Branch Stores"
        icon={Warehouse}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Facilities" value={WAREHOUSES.length} icon={Warehouse} tone="navy" />
        <StatCard label="Total Stored Units" value={formatNumber(totalStock)} icon={Package} tone="sky" />
        <StatCard label="Network Capacity" value={formatNumber(totalCapacity)} icon={Layers} tone="indigo" />
        <StatCard
          label="Avg Utilization"
          value={`${overallUtil}%`}
          icon={TrendingUp}
          tone={overallUtil > 80 ? 'amber' : 'emerald'}
          change={overallUtil > 80 ? 'High load' : 'Optimal'}
          changeTone={overallUtil > 80 ? 'neutral' : 'positive'}
        />
      </div>

      {/* Supply Chain Flow Strip */}
      <Card className="bg-gradient-to-r from-slate-50 to-white">
        <CardContent className="p-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600">
          <span className="text-navy-900 font-semibold">Distribution Flow:</span>
          <div className="flex flex-wrap items-center gap-2">
            {['Mother Depot', 'CNF', 'SSF', 'Distributor Hub', 'Branch Store'].map((tier, idx, arr) => (
              <React.Fragment key={tier}>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-sm text-navy-800">
                  {tier}
                </span>
                {idx < arr.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-orange-500" />}
              </React.Fragment>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Warehouse Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {WAREHOUSES.map(w => {
          const branch = BRANCHES.find(b => b.id === w.branchId);
          const utilization = Math.round((w.currentStock / w.capacity) * 100);
          const isSelected = selected === w.id;
          return (
            <Card
              key={w.id}
              className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                isSelected ? 'ring-2 ring-orange-500 border-orange-300 shadow-md' : 'hover:border-slate-300'
              }`}
              onClick={() => setSelected(w.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-orange-500 text-white' : 'bg-navy-50 text-navy-800'}`}>
                      <Warehouse className="w-5 h-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{w.name}</CardTitle>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" /> {w.location}
                      </p>
                    </div>
                  </div>
                  <Badge variant={w.type === 'Mother Depot' ? 'default' : 'orange'}>{w.type}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                    <p className="text-[11px] text-slate-500">Current Stock</p>
                    <p className="font-bold text-navy-900 tabular-nums mt-0.5">{formatNumber(w.currentStock)}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-100">
                    <p className="text-[11px] text-slate-500">Max Capacity</p>
                    <p className="font-bold text-navy-900 tabular-nums mt-0.5">{formatNumber(w.capacity)}</p>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-500 font-medium">Capacity Utilization</span>
                    <span className={`font-semibold tabular-nums ${utilization > 80 ? 'text-red-600' : 'text-navy-900'}`}>
                      {utilization}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        utilization > 80 ? 'bg-red-500' : utilization > 70 ? 'bg-orange-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${utilization}%` }}
                    />
                  </div>
                </div>
                {branch && (
                  <div className="pt-1 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Linked Branch</span>
                    <span className="font-medium text-navy-800">{branch.name}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedWh && (
        <Card className="border-t-2 border-t-orange-500">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Facility Details — {selectedWh.name}</CardTitle>
            <CardDescription>
              {selectedBranch ? `Operated under ${selectedBranch.name} (${selectedBranch.location})` : selectedWh.location}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <Package className="w-5 h-5 text-navy-600 mb-1.5" />
                <p className="text-xs text-slate-500">Stock Units</p>
                <p className="text-lg font-bold text-navy-900 tabular-nums">{formatNumber(selectedWh.currentStock)}</p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <TrendingUp className="w-5 h-5 text-emerald-600 mb-1.5" />
                <p className="text-xs text-slate-500">Available Space</p>
                <p className="text-lg font-bold text-navy-900 tabular-nums">
                  {formatNumber(selectedWh.capacity - selectedWh.currentStock)}
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <MapPin className="w-5 h-5 text-orange-600 mb-1.5" />
                <p className="text-xs text-slate-500">Address</p>
                <p className="font-semibold text-sm text-navy-900 mt-0.5">{selectedWh.location}</p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                <Warehouse className="w-5 h-5 text-sky-600 mb-1.5" />
                <p className="text-xs text-slate-500">Facility Tier</p>
                <p className="font-semibold text-sm text-navy-900 mt-0.5">{selectedWh.type}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
