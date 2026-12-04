import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/ui/page-header';
import { ROLES, BRANCHES } from '@/data/mockData';
import { Building2, Users, Package, Bell, Save, Settings as SettingsIcon, CheckCircle2 } from 'lucide-react';
import companyLogo from '@/assets/Logo.webp';

type SettingsTab = 'company' | 'branches' | 'roles' | 'categories' | 'notifications';

export default function Settings() {
  const [tab, setTab] = useState<SettingsTab>('company');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Analytics & System"
        title="System Settings"
        description="Configure company branding, branches, role access, product taxonomy, and alerts"
        icon={SettingsIcon}
      />

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'company' as const, label: 'Company Profile', icon: Building2 },
          { id: 'branches' as const, label: 'Branches & Warehouses', icon: Building2 },
          { id: 'roles' as const, label: 'Demo Users / Roles', icon: Users },
          { id: 'categories' as const, label: 'Categories & Units', icon: Package },
          { id: 'notifications' as const, label: 'Notifications', icon: Bell },
        ].map(t => (
          <Button
            key={t.id}
            size="sm"
            variant={tab === t.id ? 'default' : 'outline'}
            onClick={() => setTab(t.id)}
          >
            <t.icon className="w-4 h-4" /> {t.label}
          </Button>
        ))}
      </div>

      {tab === 'company' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-base">Company Profile</CardTitle>
              <CardDescription>Legal entity details used on invoices and ERP headers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-600">Company Name</label>
                <Input defaultValue="Shreya Agro Foods Ltd." className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">Tagline</label>
                <Input defaultValue="Authentic Taste. Trusted Quality." className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">Registered Address</label>
                <Input defaultValue="Andheri East, Mumbai, Maharashtra 400069" className="mt-1" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600">GSTIN</label>
                  <Input defaultValue="27AABCS1234A1Z5" className="mt-1 font-mono" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">Phone</label>
                  <Input defaultValue="+91 22 4000 1234" className="mt-1" />
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <Button variant="accent" onClick={handleSave}>
                  {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                  {saved ? 'Changes Saved!' : 'Save Changes'}
                </Button>
                {saved && <span className="text-xs font-medium text-emerald-600">Settings updated for demo session</span>}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Brand Identity</CardTitle>
              <CardDescription>Shreya Agro Foods Ltd.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center space-y-3 pt-2">
              <img
                src={companyLogo}
                alt="Shreya Agro Foods Ltd."
                className="h-24 w-auto object-contain"
              />
              <div>
                <p className="text-sm font-bold text-navy-900">Shreya Agro Foods Ltd.</p>
                <p className="text-xs text-slate-500 mt-0.5">Authentic Taste. Trusted Quality.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {tab === 'branches' && (
        <Card className="overflow-hidden">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base">Branch & Warehouse Setup</CardTitle>
            <CardDescription>Configured regional branches and operational status</CardDescription>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="erp-table-th">Branch</th>
                  <th className="erp-table-th">Type</th>
                  <th className="erp-table-th">Location</th>
                  <th className="erp-table-th">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {BRANCHES.map(b => (
                  <tr key={b.id} className="hover:bg-slate-50/80">
                    <td className="erp-table-td font-semibold text-navy-900">{b.name}</td>
                    <td className="erp-table-td"><Badge variant={b.type === 'HQ' ? 'default' : 'outline'}>{b.type}</Badge></td>
                    <td className="erp-table-td text-slate-600">{b.location}</td>
                    <td className="erp-table-td"><Badge variant="success">Active</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'roles' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Demo Roles & Permissions</CardTitle>
            <CardDescription>Role switching is available anytime from the top-right profile menu</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ROLES.map(role => (
                <div key={role} className="flex items-center justify-between p-3.5 border border-slate-200/80 rounded-xl bg-slate-50/50">
                  <span className="font-semibold text-sm text-navy-900">{role}</span>
                  <Badge variant="outline">Demo Access</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {tab === 'categories' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Product Categories & Units</CardTitle>
            <CardDescription>Taxonomy used across product catalog and stock ledgers</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">Categories</p>
              <div className="flex flex-wrap gap-2">
                {['Dairy', 'Oils', 'Grains', 'Pulses', 'Flour', 'Pickles', 'Sweeteners', 'Spices'].map(c => (
                  <Badge key={c} variant="default">{c}</Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">Measurement Units</p>
              <div className="flex flex-wrap gap-2">
                {['Litre', 'Kg', 'Gram', 'ml', 'Pack', 'Carton'].map(u => (
                  <Badge key={u} variant="outline">{u}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {tab === 'notifications' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Notification Preferences</CardTitle>
            <CardDescription>Choose which operational alerts appear in your bell center</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 max-w-lg">
            {[
              'Low stock threshold alerts',
              'Near-expiry batch warnings',
              'Inter-warehouse transfer updates',
              'Leave request approvals',
              'Sales order confirmations',
            ].map(item => (
              <label
                key={item}
                className="flex items-center justify-between p-3.5 border border-slate-200/80 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <span className="text-sm font-medium text-navy-900">{item}</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-orange-500 rounded" />
              </label>
            ))}
            <div className="pt-2">
              <Button variant="accent" onClick={handleSave}>
                {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                {saved ? 'Preferences Saved!' : 'Save Preferences'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
