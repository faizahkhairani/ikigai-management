import type { LucideIcon } from 'lucide-react';
import { cn } from 'cn';
import { Card, CardContent } from '@/components/ui/card';
import { TrendBadge } from './TrendBadge';

const TONES = {
  primary: 'bg-pastel-pink-soft text-pastel-pink-text',
  mint: 'bg-emerald-50 text-emerald-600',
  amber: 'bg-amber-50 text-amber-600',
  red: 'bg-red-50 text-red-600',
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
  const note = compareLabel ?? hint;

  return (
    <Card className="rounded-2xl border-none bg-white py-4 shadow-none">
      <CardContent className="flex h-full flex-col px-4 sm:px-5">
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-sm font-medium text-slate-600">{title}</span>
          <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-full', TONES[tone])}>
            <Icon className="size-4" />
          </span>
        </div>

        <span className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-4xl">
          {value}
        </span>

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
          {previous != null && <TrendBadge current={value} previous={previous} />}
          {note && <p className="text-xs text-slate-500">{note}</p>}
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;