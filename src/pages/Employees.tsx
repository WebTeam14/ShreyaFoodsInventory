import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { Modal } from '@/components/ui/modal';
import { EMPLOYEES, BRANCHES } from '@/data/mockData';
import { Search, Plus, Phone, Building2, Users, UserCheck, CalendarOff, ClipboardList } from 'lucide-react';

const LEAVE_REQUESTS = [
  { id: 'LR1', employee: 'Kavita Nair', type: 'Casual Leave', from: '2024-12-04', to: '2024-12-05', status: 'Pending', reason: 'Personal work' },
  { id: 'LR2', employee: 'Rahul Mehta', type: 'Sick Leave', from: '2024-11-28', to: '2024-11-29', status: 'Approved', reason: 'Fever' },
  { id: 'LR3', employee: 'Ananya Joshi', type: 'Casual Leave', from: '2024-12-10', to: '2024-12-11', status: 'Pending', reason: 'Family function' },
];

type EmployeeItem = typeof EMPLOYEES[number];

export default function Employees() {
  const [employees, setEmployees] = useState<EmployeeItem[]>(EMPLOYEES);
  const [leaves, setLeaves] = useState(LEAVE_REQUESTS);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [tab, setTab] = useState<'directory' | 'leaves'>('directory');

  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newDept, setNewDept] = useState('Operations');
  const [newDesig, setNewDesig] = useState('');
  const [newBranch, setNewBranch] = useState(BRANCHES[0]?.name || 'Mumbai HQ');

  const departments = useMemo(() => [...new Set(employees.map(e => e.department))], [employees]);

  const filtered = useMemo(
    () =>
      employees.filter(e => {
        const matchSearch =
          e.name.toLowerCase().includes(search.toLowerCase()) ||
          e.id.toLowerCase().includes(search.toLowerCase()) ||
          e.designation.toLowerCase().includes(search.toLowerCase());
        const matchDept = deptFilter === 'all' || e.department === deptFilter;
        return matchSearch && matchDept;
      }),
    [employees, search, deptFilter]
  );

  const handleAddEmployee = () => {
    if (!newName.trim()) return;
    const initials = newName
      .trim()
      .split(/\s+/)
      .map(n => n[0]?.toUpperCase() || '')
      .join('')
      .slice(0, 2);
    setEmployees(prev => [
      {
        id: `EMP00${prev.length + 1}`,
        name: newName.trim(),
        avatar: initials || 'SF',
        phone: newPhone.trim() || '+91 98765 00000',
        department: newDept,
        designation: newDesig.trim() || 'Executive',
        branch: newBranch,
        status: 'Active',
        joining: '2024-12-04',
        manager: 'HR Manager',
        shift: 'General',
      },
      ...prev,
    ]);
    setNewName('');
    setNewPhone('');
    setNewDesig('');
    setShowAdd(false);
  };

  const pendingLeaves = leaves.filter(l => l.status === 'Pending').length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="People & Field"
        title="Workforce & Leave Management"
        description="Employee directory across branches, departments, shifts, and leave approvals"
        icon={Users}
        actions={
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
              <button
                onClick={() => setTab('directory')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  tab === 'directory' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                Directory ({employees.length})
              </button>
              <button
                onClick={() => setTab('leaves')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  tab === 'leaves' ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                Leave Requests ({pendingLeaves})
              </button>
            </div>
            {tab === 'directory' && (
              <Button variant="accent" onClick={() => setShowAdd(true)}>
                <Plus className="w-4 h-4" /> Add Employee
              </Button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Workforce" value={employees.length} icon={Users} tone="navy" />
        <StatCard
          label="Active Staff"
          value={employees.filter(e => e.status === 'Active').length}
          icon={UserCheck}
          tone="emerald"
        />
        <StatCard
          label="On Leave"
          value={employees.filter(e => e.status === 'On Leave').length}
          icon={CalendarOff}
          tone="amber"
        />
        <StatCard
          label="Pending Leaves"
          value={pendingLeaves}
          icon={ClipboardList}
          tone="orange"
          change={pendingLeaves > 0 ? 'Needs review' : 'Cleared'}
        />
      </div>

      {tab === 'directory' && (
        <>
          <Card>
            <CardContent className="p-4 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search by name, ID, or designation..."
                  className="pl-9"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <select
                value={deptFilter}
                onChange={e => setDeptFilter(e.target.value)}
                className="erp-select sm:w-52"
                aria-label="Filter by department"
              >
                <option value="all">All Departments</option>
                {departments.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(emp => (
              <Card key={emp.id} className="hover:shadow-md transition-all duration-200">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy-800 to-navy-950 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-sm">
                      {emp.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-navy-900 truncate">{emp.name}</p>
                        <Badge variant={emp.status === 'Active' ? 'success' : 'warning'}>
                          {emp.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        <span className="font-mono">{emp.id}</span> • {emp.designation}
                      </p>

                      <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{emp.department} • {emp.branch}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{emp.phone}</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                        <span>Joined {emp.joining}</span>
                        <Badge variant="outline" className="text-[10px]">Shift: {emp.shift}</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab === 'leaves' && (
        <Card className="overflow-hidden">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base">Leave Requests</CardTitle>
            <CardDescription>Review and approve staff leave applications</CardDescription>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="erp-table-th">Employee</th>
                  <th className="erp-table-th">Leave Type</th>
                  <th className="erp-table-th">From</th>
                  <th className="erp-table-th">To</th>
                  <th className="erp-table-th">Reason</th>
                  <th className="erp-table-th">Status</th>
                  <th className="erp-table-th text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leaves.map(lr => (
                  <tr key={lr.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="erp-table-td font-semibold text-navy-900">{lr.employee}</td>
                    <td className="erp-table-td"><Badge variant="outline">{lr.type}</Badge></td>
                    <td className="erp-table-td tabular-nums text-slate-600">{lr.from}</td>
                    <td className="erp-table-td tabular-nums text-slate-600">{lr.to}</td>
                    <td className="erp-table-td text-slate-600">{lr.reason}</td>
                    <td className="erp-table-td">
                      <Badge
                        variant={
                          lr.status === 'Approved' ? 'success' : lr.status === 'Rejected' ? 'destructive' : 'warning'
                        }
                      >
                        {lr.status}
                      </Badge>
                    </td>
                    <td className="erp-table-td text-right">
                      {lr.status === 'Pending' ? (
                        <div className="inline-flex gap-1.5">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-emerald-700 border-emerald-200 hover:bg-emerald-50"
                            onClick={() => setLeaves(prev => prev.map(l => l.id === lr.id ? { ...l, status: 'Approved' } : l))}
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-red-600 border-red-200 hover:bg-red-50"
                            onClick={() => setLeaves(prev => prev.map(l => l.id === lr.id ? { ...l, status: 'Rejected' } : l))}
                          >
                            Reject
                          </Button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">Processed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        title="Add Employee"
        subtitle="Onboard a new member to Shreya Agro Foods Ltd."
        footer={
          <>
            <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button variant="accent" onClick={handleAddEmployee}>Save Employee</Button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-600">Full Name</label>
            <Input value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g., Rohan Kulkarni" className="mt-1" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Phone Number</label>
            <Input value={newPhone} onChange={e => setNewPhone(e.target.value)} placeholder="+91 98765 43218" className="mt-1" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600">Department</label>
              <select value={newDept} onChange={e => setNewDept(e.target.value)} className="erp-select w-full mt-1">
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600">Branch</label>
              <select value={newBranch} onChange={e => setNewBranch(e.target.value)} className="erp-select w-full mt-1">
                {BRANCHES.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Designation</label>
            <Input value={newDesig} onChange={e => setNewDesig(e.target.value)} placeholder="e.g., Area Sales Officer" className="mt-1" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
