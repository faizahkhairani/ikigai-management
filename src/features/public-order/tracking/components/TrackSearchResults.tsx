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

const GRID = 'grid gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3';
const PAGE_BUTTON =
  'ik-btn-line size-11 p-0';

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
          <Skeleton key={index} className="h-72 w-full rounded-[28px] bg-ik-sky" />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center text-center ik-panel gap-3 px-6 py-12">
        <div className="space-y-1 flex flex-col items-center justify-center">
          <img src="/no-data-found.png" alt="no data found" className='object-contain lg:h-25 lg:w-25 h-20 w-20' />
          <p className="font-ik-title text-2xl text-ik-title">
            Order tidak ditemukan
          </p>
          <p className="text-sm text-balance text-ik-mut">
            Cek lagi nomor resi, nomor WA, atau username yang kamu masukkan.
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
                className="ik-card group flex h-full flex-col gap-4 transition hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ik-title motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="flex flex-col items-start gap-3">
                  <div className="w-full min-w-0">
                    {title && (
                      <p className="truncate font-ik-title text-[21px]/7 text-ik-title">
                        {title}
                      </p>
                    )}
                    {order.customer.identifier && order.customer.name && (
                      <p className="mt-1 truncate text-sm font-semibold text-ik-ink">
                        {order.customer.name}
                      </p>
                    )}
                    <p className="mt-1 text-[13px] break-all text-ik-mut tabular-nums">
                      {order.resiThailand}
                    </p>
                  </div>

                  <Badge
                    className={`ik-ribbon shrink-0 text-sm ${order_status_class[order.status]}`}
                  >
                    {order_status_label[order.status]}
                  </Badge>
                </div>

                {/* Detail */}
                <dl className="divide-y divide-ik-sky-line text-sm">
                  {[
                    ['Batch', order.batch?.name ?? '-'],
                    ['Tanggal', formatDate(order.createdAt)],
                    ['Jumlah', `${order._count.items} barang`],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-baseline justify-between gap-4 py-2">
                      <dt className="text-ik-mut">{label}</dt>
                      <dd className="min-w-0 text-right font-semibold wrap-break-words text-ik-ink">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Footer */}
                <span className="mt-auto flex items-center justify-end gap-1 border-t border-dashed border-ik-sky-line pt-3 font-ik-title text-base text-ik-rose">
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
          <p className="text-[13px] text-ik-mut">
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
              className="font-ik-title text-sm whitespace-nowrap text-ik-ink tabular-nums"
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