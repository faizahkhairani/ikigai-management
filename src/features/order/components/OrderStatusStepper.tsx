import { Check } from 'lucide-react';
import { cn } from "cn"
import { ORDER_PIPELINE, order_status_label } from '../constants';
import type { OrderStatus, OrderStatusLog } from '../types';

type StatusLog = Pick<OrderStatusLog, 'toStatus'>;
type Props = {
  status: OrderStatus;
  statusLogs: StatusLog[];
  compactOnMobile?: boolean; // true = di HP jadi progress bar ringkas, tanpa scroll ke samping
};

// Posisi terakhir di alur normal. Untuk ISSUE/CANCELLED, cari dari riwayat:
// status terakhir yang masih ada di alur normal.
const getReachedIndex = (status: OrderStatus, statusLogs: StatusLog[]) => {
  const direct = ORDER_PIPELINE.indexOf(status);
  if (direct !== -1) return direct;

  const lastInPipeline = [...statusLogs]
    .reverse()
    .find((log) => ORDER_PIPELINE.includes(log.toStatus));
  return lastInPipeline ? ORDER_PIPELINE.indexOf(lastInPipeline.toStatus) : 0;
};

const OrderStatusStepper = ({ status, statusLogs, compactOnMobile = false }: Props) => {
  const isOffPipeline = !ORDER_PIPELINE.includes(status); // ISSUE / CANCELLED
  const reachedIndex = getReachedIndex(status, statusLogs);

  const nextStep = isOffPipeline ? undefined : ORDER_PIPELINE[reachedIndex + 1];

  return (
    <>
      {compactOnMobile && (
        <div className="flex flex-col gap-2 sm:hidden">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className={cn('font-semibold', isOffPipeline && 'text-destructive')}>
              {order_status_label[status]}
            </span>
            <span className="shrink-0 text-xs text-muted-foreground">
              Tahap {reachedIndex + 1} dari {ORDER_PIPELINE.length}
            </span>
          </div>
          <div className="flex gap-1" aria-hidden="true">
            {ORDER_PIPELINE.map((step, index) => (
              <span
                key={step}
                className={cn(
                  'h-1.5 flex-1 rounded-full',
                  index > reachedIndex && 'bg-border',
                  index <= reachedIndex && 'bg-primary',
                  index === reachedIndex && isOffPipeline && 'bg-destructive'
                )}
              />
            ))}
          </div>
          {nextStep && (
            <span className="text-xs text-muted-foreground">
              Berikutnya: {order_status_label[nextStep]}
            </span>
          )}
        </div>
      )}

      <div className={cn('overflow-x-auto', compactOnMobile && 'hidden sm:block')}>
        <ol className="flex min-w-160">
          {ORDER_PIPELINE.map((step, index) => {
            const isDone = index < reachedIndex || status === 'COMPLETED';
            const isCurrent = index === reachedIndex && status !== 'COMPLETED';

            return (
              <li key={step} className="relative flex flex-1 flex-col items-center gap-1 text-center">
                {/* garis penghubung ke tahap sebelumnya */}
                {index > 0 && (
                  <span
                    className={cn(
                      'absolute right-1/2 top-2.75 h-0.5 w-full',
                      index <= reachedIndex ? 'bg-primary' : 'bg-border'
                    )}
                  />
                )}

                <span
                  className={cn(
                    'relative z-10 flex size-6 items-center justify-center rounded-full border-2 bg-background text-[10px] font-semibold',
                    isDone && 'border-primary bg-primary text-primary-foreground',
                    isCurrent &&
                      (isOffPipeline
                        ? 'border-destructive text-destructive'
                        : 'border-primary text-primary'),
                    !isDone && !isCurrent && 'border-border text-muted-foreground'
                  )}
                >
                  {isDone ? <Check className="size-3" /> : index + 1}
                </span>

                <span
                  className={cn(
                    'px-0.5 text-[10px] leading-tight',
                    isCurrent ? 'font-semibold' : 'text-muted-foreground'
                  )}
                >
                  {order_status_label[step]}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
};

export default OrderStatusStepper;