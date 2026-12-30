import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { order_status_label, order_status_class } from '@/features/order/constants';
import { formatDate } from '@/lib/format';
import type { Pagination } from '@/types/types';
import type { TrackedOrderSummary } from '../../order-form/types';

type Props = {
  orders: TrackedOrderSummary[];
  isLoading: boolean;
  isFetching: boolean;
  pagination: Pagination | null;
  onPageChange: (page: number) => void;
};

const GRID = 'grid gap-x-4 gap-y-6 pt-2 sm:grid-cols-2';
const PAGE_BUTTON =
  'size-11 rounded-full border-[1.5px] border-pastel-pink-dark bg-white p-0 text-pastel-pink-text shadow-none hover:bg-pastel-pink hover:text-pastel-pink-text';

const TrackSearchResults = ({
  orders,
  isLoading,
  isFetching,
  pagination,
  onPageChange,
}: Props) => {
  if (isLoading) {
    return (
      <div className={GRID}>
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-52 w-full rounded-[18px] bg-white/70" />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center text-center gap-3 rounded-2xl border border-dashed border-pink-200 bg-white px-6 py-12">
        <div className="space-y-1 flex flex-col items-center justify-center">
          <img src="/no-data-found.png" alt="no data found" className='object-contain lg:h-25 lg:w-25 h-20 w-20' />
          <p className="font-display text-xl font-semibold">
            Order tidak ditemukan
          </p>
          <p className="text-sm text-balance text-stone-600">
            Cek lagi nomor resi, nomor WA, atau username yang kamu masukkan, atau coba batch lain.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ul
        aria-busy={isFetching}
        className={`${GRID} transition-opacity ${isFetching ? 'opacity-60' : ''}`}
      >
       {orders.map((order) => {
          const title = order.customer.identifier || order.customer.name;
          return (
            <li key={order.trackingToken} className="min-w-0">
              <Link
                to={`/track/${order.trackingToken}`}
                className="group relative flex h-full flex-col gap-4 rounded-[18px] bg-white px-4 pt-6 pb-3 shadow-[0_4px_16px_rgb(115_38_82/0.09)] transition before:absolute before:-top-2 before:left-5 before:h-5 before:w-16 before:-rotate-2 before:bg-pastel-purple-dark before:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgb(115_38_82/0.16)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-pastel-blue-dark motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex-1">
                    {title && (
                      <p className="relative isolate w-fit max-w-full truncate px-1.5 font-display text-lg/6 font-semibold text-slate-800 before:absolute before:inset-x-0 before:bottom-0 before:-z-10 before:h-3 before:bg-pastel-purple-soft">
                        {title}
                      </p>
                    )}
                    {order.customer.identifier && order.customer.name && (
                      <p className="mt-1.5 truncate px-1.5 text-sm font-semibold text-slate-800">
                        {order.customer.name}
                      </p>
                    )}
                    <p className="mt-1 px-1.5 text-[13px] break-all text-slate-600 tabular-nums">
                      {order.resiThailand}
                    </p>
                  </div>

                  <Badge
                    className={`shrink-0 rounded-[10px] border-[1.5px] border-dashed border-current/50 px-2.5 py-1 font-display text-[13px] font-medium ${order_status_class[order.status]}`}
                  >
                    {order_status_label[order.status]}
                  </Badge>
                </div>

                {/* Detail */}
                <dl className="divide-y divide-pastel-purple-dark/20 px-1.5 text-sm">
                  {[
                    ['Batch', order.batch?.name ?? '-'],
                    ['Tanggal', formatDate(order.createdAt)],
                    ['Jumlah', `${order._count.items} barang`],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-baseline justify-between gap-4 py-2">
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="min-w-0 text-right font-semibold wrap-break-words text-slate-800">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Footer */}
                <span className="mt-auto flex items-center justify-end gap-1 border-t border-dashed border-pastel-purple-dark pt-3 font-display text-sm font-semibold text-pastel-pink-text">
                  Lihat detail
                  <ChevronRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {pagination && pagination.total > 0 && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] text-slate-600">
            Menampilkan{' '}
            {(pagination.page - 1) * pagination.pageSize + 1}–
            {Math.min(pagination.page * pagination.pageSize, pagination.total)} dari{' '}
            {pagination.total} order
          </p>

          <div className="flex shrink-0 items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Halaman sebelumnya"
              disabled={pagination.page <= 1 || isFetching}
              onClick={() => onPageChange(pagination.page - 1)}
              className={PAGE_BUTTON}
            >
              <ChevronLeft className="size-5" aria-hidden />
            </Button>
            <span
              className="font-display text-sm font-semibold whitespace-nowrap text-slate-800 tabular-nums"
              aria-live="polite"
            >
              {pagination.page} / {pagination.totalPages}
            </span>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Halaman berikutnya"
              disabled={pagination.page >= pagination.totalPages || isFetching}
              onClick={() => onPageChange(pagination.page + 1)}
              className={PAGE_BUTTON}
            >
              <ChevronRight className="size-5" aria-hidden />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackSearchResults;