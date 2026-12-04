import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { Modal } from '@/components/ui/modal';
import { ATTENDANCE, EMPLOYEES } from '@/data/mockData';
import { Clock, Camera, CheckCircle2, AlertCircle, Users, Timer } from 'lucide-react';

export default function Attendance() {
  const [records, setRecords] = useState(ATTENDANCE);
  const [statusFilter, setStatusFilter] = useState('all');
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState(EMPLOYEES[0]?.id || '');

  const handleCheckIn = () => {
    setSimulating(true);
    setTimeout(() => {
      const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });
      setRecords(prev =>
        prev.map(r =>
          r.employeeId === selectedEmp
            ? r.checkIn && !r.checkOut
              ? { ...r, checkOut: nowTime }
              : { ...r, checkIn: nowTime, status: 'Present' }
            : r
        )
      );
      setSimulating(false);
      setShowCheckIn(false);
    }, 1200);
  };

  const todayPresent = records.filter(r => r.status === 'Present' || r.status === 'Late').length;
  const todayAbsent = records.filter(r => r.status === 'Absent' || r.status === 'On Leave').length;
  const lateCount = records.filter(r => r.status === 'Late').length;

  const filtered = useMemo(
    () => (statusFilter === 'all' ? records : records.filter(r => r.status === statusFilter)),
    [records, statusFilter]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="People & Field"
        title="Attendance & Shift Logs"
        description="Daily check-in, check-out, and biometric verification simulation across all branches"
        icon={Clock}
        actions={
          <Button variant="accent" onClick={() => setShowCheckIn(true)}>
            <Clock className="w-4 h-4" /> Check-In / Check-Out
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Present Today"
          value={todayPresent}
          icon={CheckCircle2}
          tone="emerald"
          change={`${Math.round((todayPresent / records.length) * 100)}% Attendance`}
          changeTone="positive"
        />
        <StatCard label="Absent / On Leave" value={todayAbsent} icon={AlertCircle} tone="red" />
        <StatCard label="Late Arrivals" value={lateCount} icon={Timer} tone="amber" />
        <StatCard label="Total Roster" value={records.length} icon={Users} tone="navy" />
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="pb-3 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <CardTitle className="text-base">Today's Attendance Log ({filtered.length})</CardTitle>
            <CardDescription>Real-time branch check-in & shift status</CardDescription>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['all', 'Present', 'Late', 'Absent', 'On Leave'].map(st => (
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
                <th className="erp-table-th">Employee</th>
                <th className="erp-table-th">Branch</th>
                <th className="erp-table-th">Check-In</th>
                <th className="erp-table-th">Check-Out</th>
                <th className="erp-table-th">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(r => {
                const initials = r.name.split(' ').map(n => n[0]).join('');
                return (
                  <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="erp-table-td">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-navy-100 text-navy-800 flex items-center justify-center text-xs font-bold">
                          {initials}
                        </div>
                        <span className="font-semibold text-navy-900">{r.name}</span>
                      </div>
                    </td>
                    <td className="erp-table-td text-slate-600">{r.branch}</td>
                    <td className="erp-table-td">
                      {r.checkIn ? (
                        <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-xs font-medium text-emerald-700">
                          {r.checkIn}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="erp-table-td">
                      {r.checkOut ? (
                        <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-700">
                          {r.checkOut}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="erp-table-td">
                      <Badge
                        variant={
                          r.status === 'Present'
                            ? 'success'
                            : r.status === 'Late'
                            ? 'warning'
                            : r.status === 'On Leave'
                            ? 'info'
                            : 'destructive'
                        }
                      >
                        {r.status}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={showCheckIn}
        onClose={() => !simulating && setShowCheckIn(false)}
        title="Employee Check-In / Check-Out"
        subtitle="Simulated face verification punch terminal"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowCheckIn(false)} disabled={simulating}>
              Cancel
            </Button>
            <Button variant="accent" onClick={handleCheckIn} disabled={simulating}>
              {simulating ? 'Verifying Face...' : 'Confirm Punch'}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-600">Select Employee</label>
            <select
              value={selectedEmp}
              onChange={e => setSelectedEmp(e.target.value)}
              className="erp-select w-full mt-1"
            >
              {EMPLOYEES.map(e => (
                <option key={e.id} value={e.id}>{e.name} ({e.branch})</option>
              ))}
            </select>
          </div>

          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center bg-slate-50/70">
            <div
              className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-3 transition-all ${
                simulating
                  ? 'bg-orange-100 ring-4 ring-orange-400/40 animate-pulse'
                  : 'bg-navy-100'
              }`}
            >
              {simulating ? (
                <span className="text-orange-700 text-xs font-bold">Scanning...</span>
              ) : (
                <Camera className="w-10 h-10 text-navy-500" />
              )}
            </div>
            <p className="text-sm font-semibold text-navy-900">Face Verification Preview</p>
            <p className="text-xs text-orange-600 mt-1 font-medium">
              Demo simulation – no real camera or biometric data is captured
            </p>
          </div>

          <div className="text-center text-xs text-slate-500 font-mono">
            {new Date().toLocaleString('en-IN')}
          </div>
        </div>
      </Modal>
    </div>
  );
}
