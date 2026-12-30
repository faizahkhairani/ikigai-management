import { SectionCard } from './SectionCard';
import { ORDER_PIPELINE, order_status_label } from '@/features/order/constants';
import type { OrderStatus } from '@/features/order/types';
import { cn } from 'cn';

type Props = {
  byStatus: Record<OrderStatus, number>;
};

// urut sesuai ORDER_PIPELINE: Waiting → Completed
const SEGMENT_COLORS = [
  '#60A5FA', // Waiting
  '#4F83E8', // Arrived Thailand
  '#6366F1', // Arrived Indonesia
  '#818CF8', // Sorting
  '#A78BFA', // Packing Queue
  '#C084FC', // Packing
  '#E879C0', // Ready to Ship
  '#EC6B9A', // Shipped
  '#DB4B83', // Completed
];

const StatusPipelineCard = ({ byStatus }: Props) => {
  const total = ORDER_PIPELINE.reduce((sum, status) => sum + byStatus[status], 0);

  return (
    <SectionCard
      title="Order per status"
      description="Dari order masuk sampai terkirim."
      action={
        <p className="whitespace-nowrap text-sm text-slate-500">
          <span className="font-semibold tabular-nums text-slate-900">{total}</span> order
        </p>
      }
    >
      <ol className="grid grid-cols-3 gap-x-3 gap-y-5 lg:grid-cols-9">
        {ORDER_PIPELINE.map((status, i) => {
          const count = byStatus[status];
          const share = total > 0 ? (count / total) * 100 : 0;

          return (
            <li key={status} className="min-w-0">
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none"
                  style={{
                    width: `${share}%`,
                    backgroundColor: SEGMENT_COLORS[i % SEGMENT_COLORS.length],
                  }}
                />
              </div>

              <div className="mt-2.5 flex items-baseline gap-1.5 tabular-nums">
                <span
                  className={cn(
                    'text-xl font-semibold',
                    count > 0 ? 'text-slate-900' : 'text-slate-400'
                  )}
                >
                  {count}
                </span>
                {count > 0 && (
                  <span className="text-xs text-slate-500">{Math.round(share)}%</span>
                )}
              </div>

              <p className="mt-0.5 text-xs text-slate-500">{order_status_label[status]}</p>
            </li>
          );
        })}
      </ol>
    </SectionCard>
  );
};

export default StatusPipelineCard;