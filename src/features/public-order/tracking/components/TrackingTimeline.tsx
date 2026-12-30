import { ORDER_PIPELINE, order_status_label } from '@/features/order/constants';
import type { OrderStatus, OrderStatusLog } from '@/features/order/types';

type StatusLog = Pick<OrderStatusLog, 'toStatus'>;

type Props = {
  status: OrderStatus;
  statusLogs: StatusLog[];
};

type Step = {
  status: OrderStatus;
  state: 'done' | 'current' | 'problem' | 'next';
};

const DOT = {
  done: 'size-3 bg-pastel-pink-text',
  current: 'size-5 border-[5px] border-pastel-pink-text bg-white',
  problem: 'size-5 border-[5px] border-red-600 bg-white',
  next: 'size-3 border-2 border-pastel-purple-dark bg-white',
};

const LABEL = {
  done: 'text-sm text-slate-700',
  current: 'font-display text-xl font-semibold text-pastel-pink-text',
  problem: 'font-display text-xl font-semibold text-red-700',
  next: 'text-sm text-slate-500',
};

const STATE_TEXT = {
  done: 'Sudah lewat: ',
  current: 'Sekarang: ',
  problem: 'Sekarang: ',
  next: 'Berikutnya: ',
};

// ISSUE / CANCELLED tidak ada di alur normal, jadi cari status normal terakhir dari riwayat.
const getReachedIndex = (status: OrderStatus, statusLogs: StatusLog[]) => {
  const direct = ORDER_PIPELINE.indexOf(status);
  if (direct !== -1) return direct;

  const last = [...statusLogs]
    .reverse()
    .find((log) => ORDER_PIPELINE.includes(log.toStatus));
  return last ? ORDER_PIPELINE.indexOf(last.toStatus) : 0;
};

const getSteps = (status: OrderStatus, statusLogs: StatusLog[]): Step[] => {
  const reached = getReachedIndex(status, statusLogs);
  const isOffPipeline = !ORDER_PIPELINE.includes(status);

  const steps = ORDER_PIPELINE.map((step, index): Step => {
    if (index > reached) return { status: step, state: 'next' };
    if (index < reached || isOffPipeline) return { status: step, state: 'done' };
    return { status: step, state: 'current' };
  });

  if (!isOffPipeline) return steps;

  // Status bermasalah disisipkan tepat setelah tahap terakhir yang tercapai.
  // Kalau dibatalkan, tahap berikutnya tidak ditampilkan.
  return [
    ...steps.slice(0, reached + 1),
    { status, state: 'problem' },
    ...(status === 'CANCELLED' ? [] : steps.slice(reached + 1)),
  ];
};

const TrackingTimeline = ({ status, statusLogs }: Props) => {
  const steps = getSteps(status, statusLogs);

  return (
    <ol>
      {steps.map((step, index) => {
        const next = steps[index + 1];
        const isNow = step.state === 'current' || step.state === 'problem';

        return (
          <li
            key={step.status}
            aria-current={isNow ? 'step' : undefined}
            className="relative flex items-center gap-3.5 py-2"
          >
            {next && (
              <span
                aria-hidden
                className={`absolute top-1/2 left-2.5 h-full border-l-2 ${
                  next.state === 'next'
                    ? 'border-dotted border-pastel-purple-dark'
                    : 'border-pastel-pink-text'
                }`}
              />
            )}
            <span aria-hidden className="relative grid size-5 shrink-0 place-items-center">
              <span className={`rounded-full ${DOT[step.state]}`} />
            </span>
            <span className={LABEL[step.state]}>
              <span className="sr-only">{STATE_TEXT[step.state]}</span>
              {order_status_label[step.status]}
            </span>
          </li>
        );
      })}
    </ol>
  );
};

export default TrackingTimeline;