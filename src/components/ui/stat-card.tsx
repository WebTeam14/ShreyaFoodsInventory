import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type Tone = 'navy' | 'orange' | 'emerald' | 'sky' | 'amber' | 'red' | 'purple' | 'indigo';

const toneStyles: Record<Tone, { iconBg: string; borderTop: string }> = {
  navy: { iconBg: 'bg-navy-50 text-navy-800 ring-1 ring-navy-200/70', borderTop: 'border-t-navy-600' },
  orange: { iconBg: 'bg-orange-50 text-orange-600 ring-1 ring-orange-200/70', borderTop: 'border-t-orange-500' },
  emerald: { iconBg: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70', borderTop: 'border-t-emerald-500' },
  sky: { iconBg: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200/70', borderTop: 'border-t-sky-500' },
  amber: { iconBg: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70', borderTop: 'border-t-amber-500' },
  red: { iconBg: 'bg-red-50 text-red-600 ring-1 ring-red-200/70', borderTop: 'border-t-red-500' },
  purple: { iconBg: 'bg-purple-50 text-purple-700 ring-1 ring-purple-200/70', borderTop: 'border-t-purple-500' },
  indigo: { iconBg: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70', borderTop: 'border-t-indigo-500' },
};

interface StatCardProps {
  label: string;
  value: React.ReactNode;
  icon?: LucideIcon;
  tone?: Tone;
  change?: string;
  changeTone?: 'positive' | 'negative' | 'neutral';
  helper?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = 'navy',
  change,
  changeTone = 'neutral',
  helper,
  className,
}: StatCardProps) {
  const styles = toneStyles[tone];
  const changeBadgeClass =
    changeTone === 'positive'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
      : changeTone === 'negative'
      ? 'bg-red-50 text-red-700 border-red-200/80'
      : 'bg-slate-100 text-slate-600 border-slate-200/80';

  return (
    <Card
      className={cn(
        'border-t-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md',
        styles.borderTop,
        className
      )}
    >
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-500 truncate">{label}</p>
            <p className="mt-1.5 text-2xl font-bold tracking-tight text-navy-900 tabular-nums">
              {value}
            </p>
            {(change || helper) && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {change && (
                  <span
                    className={cn(
                      'inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold',
                      changeBadgeClass
                    )}
                  >
                    {change}
                  </span>
                )}
                {helper && <span className="text-xs text-slate-400">{helper}</span>}
              </div>
            )}
          </div>
          {Icon && (
            <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', styles.iconBg)}>
              <Icon className="h-5 w-5" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
