import { Card, CardContent } from '@/components/ui/card';
import { cn } from 'cn';
import type { LucideIcon } from 'lucide-react';
import { TrendBadge } from './TrendBadge';

const TONES = {
  primary: {
    chip: 'bg-pastel-pink-soft text-pastel-pink-text',
    // label: 'text-slate-500',
  },
  mint: {
    chip: 'bg-emerald-100 text-emerald-500',
    // label: 'text-emerald-500',
  },
  amber: {
    chip: 'bg-amber-100 text-amber-500',
    // label: 'text-amber-500',
  },
  red: {
    chip: 'bg-red-100 text-red-500',
    // label: 'text-pastel-pink-text',
  },
} as const;

type Props = {
  title: string;
  value: number;
  hint?: string;
  tone?: keyof typeof TONES;
  icon: LucideIcon;
  previous?: number | null;
  compareLabel?: string;
};

const StatCard = ({ title, value, hint, tone = 'primary', icon: Icon, previous, compareLabel }: Props) => {
  const t = TONES[tone];

  return (
    <Card className="bg-white border-none rounded-xl shadow-none">
      <CardContent className="flex flex-col gap-3 px-3 sm:gap-4 sm:px-4">
        <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
          <span
            className={cn(
              'flex size-7 shrink-0 items-center justify-center rounded-full',
              t.chip
            )}
          >
            <Icon className="size-4" />
          </span>
          <span className="min-w-0 flex-1 truncate text-sm font-medium text-black sm:flex-initial">
            {title}
          </span>
          {previous !== undefined && (
            <div className="w-full sm:ml-auto sm:w-auto">
              <TrendBadge current={value} previous={previous} />
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-end gap-x-2 sm:flex-nowrap">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 tabular-nums">
            {value}
          </span>
          {hint && (
            <span className="truncate text-xs text-slate-500">{hint}</span>
          )}

        </div>
        
        {/* {compareLabel && (
          <p className={cn('text-sm font-medium', t.label)}>{compareLabel}</p>
        )} */}
        {compareLabel && (
          <p className="text-xs text-slate-500 sm:text-sm">{compareLabel}</p>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;