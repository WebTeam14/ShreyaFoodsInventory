import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/ui/page-header';
import { StatCard } from '@/components/ui/stat-card';
import { GPS_LOCATIONS } from '@/data/mockData';
import { MapPin, Navigation, Clock, User, Radio, ShieldCheck, Info } from 'lucide-react';

const MARKER_POSITIONS = [
  { left: '24%', top: '34%' },
  { left: '68%', top: '30%' },
  { left: '44%', top: '66%' },
  { left: '34%', top: '52%' },
];

export default function GPS() {
  const [selected, setSelected] = useState(GPS_LOCATIONS[0]?.id || null);

  const selectedLoc = GPS_LOCATIONS.find(g => g.id === selected);
  const onVisitCount = GPS_LOCATIONS.filter(g => g.status === 'On Visit').length;
  const atOfficeCount = GPS_LOCATIONS.filter(g => g.status === 'At Office').length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="People & Field"
        title="Field Workforce GPS Tracking"
        description="Simulated live check-in coordinates, customer visit telemetry, and geofence status"
        icon={MapPin}
      />

      <div className="flex items-start gap-3 bg-orange-50/90 border border-orange-200/80 rounded-xl p-3.5 text-xs sm:text-sm text-orange-900">
        <Info className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
        <div>
          <strong>Demo Notice:</strong> All coordinates, geofences, and field movements below are simulated for demonstration. No live GPS tracking is active.
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Tracked Field Staff" value={GPS_LOCATIONS.length} icon={Radio} tone="navy" />
        <StatCard label="On Customer Visit" value={onVisitCount} icon={Navigation} tone="orange" />
        <StatCard label="Within Geofence" value={`${atOfficeCount + onVisitCount}/${GPS_LOCATIONS.length}`} icon={ShieldCheck} tone="emerald" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Simulated Map Panel */}
        <Card className="lg:col-span-2 overflow-hidden">
          <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <MapPin className="w-4 h-4 text-orange-500" /> Regional Telemetry Map (Simulated)
              </CardTitle>
              <CardDescription>Click any staff pin to inspect coordinates and geofence</CardDescription>
            </div>
            <Badge variant="orange">Maharashtra Zone</Badge>
          </CardHeader>
          <CardContent className="p-4">
            <div className="relative w-full h-80 md:h-[400px] bg-gradient-to-br from-slate-100 via-sky-50/40 to-slate-200/90 rounded-2xl overflow-hidden border border-slate-200/80">
              {/* Subtle Map Grid & Route Lines */}
              <svg className="absolute inset-0 w-full h-full opacity-45" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cbd5e1" strokeWidth="0.7" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#mapGrid)" />
                <path d="M 80 300 Q 240 160 440 220 T 680 110" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="6 6" />
                <path d="M 140 80 Q 280 220 520 310" fill="none" stroke="#cbd5e1" strokeWidth="2" />
              </svg>

              {/* City Zone Rings */}
              <div className="absolute top-[22%] left-[18%] w-36 h-36 rounded-full border border-dashed border-navy-300/60 bg-navy-100/15 pointer-events-none" />
              <div className="absolute top-[18%] left-[58%] w-32 h-32 rounded-full border border-dashed border-orange-300/70 bg-orange-100/15 pointer-events-none" />
              <div className="absolute top-[46%] left-[28%] w-40 h-40 rounded-full border border-dashed border-emerald-300/70 bg-emerald-100/15 pointer-events-none" />

              {/* Markers */}
              {GPS_LOCATIONS.map((loc, i) => {
                const pos = MARKER_POSITIONS[i % MARKER_POSITIONS.length];
                const isSelected = selected === loc.id;
                const badgeColor =
                  loc.status === 'On Visit'
                    ? 'bg-orange-500 ring-orange-200'
                    : loc.status === 'At Office'
                    ? 'bg-emerald-600 ring-emerald-200'
                    : 'bg-navy-700 ring-navy-200';
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelected(loc.id)}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
                      isSelected ? 'z-20 scale-115' : 'z-10 hover:scale-105'
                    }`}
                    style={{ left: pos.left, top: pos.top }}
                  >
                    <div className="relative flex flex-col items-center">
                      {isSelected && (
                        <span className="absolute -inset-2 rounded-full bg-orange-400/35 animate-ping" />
                      )}
                      <div
                        className={`relative w-11 h-11 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg ring-4 ${badgeColor}`}
                      >
                        {loc.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span
                        className={`mt-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full shadow-sm border ${
                          isSelected
                            ? 'bg-navy-900 text-white border-navy-900'
                            : 'bg-white/95 text-navy-900 border-slate-200'
                        }`}
                      >
                        {loc.name.split(' ')[0]}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Legend */}
              <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl px-3 py-2 text-xs space-y-1.5 shadow-sm">
                <div className="flex items-center gap-2 font-medium text-slate-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> On Visit
                </div>
                <div className="flex items-center gap-2 font-medium text-slate-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> At Office
                </div>
                <div className="flex items-center gap-2 font-medium text-slate-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-navy-700" /> Idle
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Side Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Active Field Staff</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {GPS_LOCATIONS.map(loc => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelected(loc.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    selected === loc.id
                      ? 'border-orange-400 bg-orange-50/70 shadow-sm'
                      : 'border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-sm text-navy-900">{loc.name}</p>
                    <Badge
                      variant={
                        loc.status === 'On Visit'
                          ? 'orange'
                          : loc.status === 'At Office'
                          ? 'success'
                          : 'secondary'
                      }
                    >
                      {loc.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{loc.branch}</p>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" /> Last ping {loc.lastUpdate}
                  </p>
                </button>
              ))}
            </CardContent>
          </Card>

          {selectedLoc && (
            <Card className="border-t-2 border-t-orange-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Selected Executive</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="font-semibold text-navy-900">{selectedLoc.name}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-slate-600">{selectedLoc.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Navigation className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                    {selectedLoc.lat.toFixed(4)}, {selectedLoc.lng.toFixed(4)}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-500">Geofence Compliance</span>
                    <span className="font-semibold text-emerald-700">Within Radius</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full w-4/5 bg-emerald-500 rounded-full" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Event History */}
      <Card>
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="text-base">Location Event Timeline (Simulated)</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="divide-y divide-slate-100">
            {[
              { time: '11:20 AM', event: 'Ananya Joshi arrived at Chikalthana, Aurangabad', status: 'Check-in', variant: 'info' as const },
              { time: '10:45 AM', event: 'Sneha Desai started visit at Ambad MIDC, Nashik', status: 'On Visit', variant: 'orange' as const },
              { time: '09:50 AM', event: 'Rahul Mehta idle near Hadapsar, Pune', status: 'Idle', variant: 'secondary' as const },
              { time: '09:40 AM', event: 'Amit Patel checked in at Pune Branch Office', status: 'At Office', variant: 'success' as const },
            ].map((e, i) => (
              <div key={i} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span className="font-mono text-xs text-slate-500 w-20 shrink-0">{e.time}</span>
                <span className="flex-1 text-sm text-navy-900 min-w-[200px]">{e.event}</span>
                <Badge variant={e.variant}>{e.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
