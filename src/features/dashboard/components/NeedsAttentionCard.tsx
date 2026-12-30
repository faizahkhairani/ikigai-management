import { Link } from 'react-router-dom';
import { AlertTriangle, PauseCircle, ArrowRight } from 'lucide-react';
import { cn } from 'cn';
import type { NeedsAttention } from '../types';
import { SectionCard } from './SectionCard';

function sinceLabel(iso: string) {
  const hours = Math.floor((Date.now() - new Date(iso).getTime()) / 3_600_000);
  if (hours < 1) return 'baru saja';
  if (hours < 24) return `${hours} jam`;
  return `${Math.floor(hours / 24)} hari`;
}

type Props = {
  batchId: string;
  data: NeedsAttention;
};

export function NeedsAttentionCard({ batchId, data }: Props) {
  return (
    <SectionCard
      title={
        <>
          Needs Attention
          {data.total > 0 && (
            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700">
              {data.total}
            </span>
          )}
        </>
      }
      description="Order Hold dan Issue di batch ini, yang terlama di atas."
      contentClassName="p-1"
      action={data.total > data.items.length && (
        <Link
          to={`/orders?batchId=${batchId}`}
          className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80"
        >
          Lihat semua ({data.total})
          <ArrowRight className="size-4" />
        </Link>
      )}
    >
      
      {data.items.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          Semua beres, tidak ada order yang perlu ditindak.
        </p>
      ) : (
        <ul className="divide-y">
          {data.items.map((item) => {
          const isIssue = item.reason === 'ISSUE';
          const Icon = isIssue ? AlertTriangle : PauseCircle;
            return (
              <li key={item.id}>
                <Link
                  to={`/orders?batchId=${batchId}&status=${item.status}`}
                  className="flex w-full items-center gap-3 py-3 px-3 rounded-lg transition hover:bg-muted/50"
                >
                  <Icon className={cn('size-5 shrink-0', isIssue ? 'text-rose-600' : 'text-amber-600')} />
                  <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                      {item.resi} · {item.customerName}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                      {isIssue
                      ? 'Issue'
                      : `Hold · ${item.paymentStatus === 'dp' ? 'baru DP' : 'belum bayar'}`}
                      {' · '}
                      {item.status.replaceAll('_', ' ')}
                  </p>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">{sinceLabel(item.since)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </SectionCard>
  );
}