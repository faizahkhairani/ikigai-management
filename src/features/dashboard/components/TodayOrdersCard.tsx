import { Link } from 'react-router-dom';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { order_status_label, order_status_class } from '@/features/order/constants';
import { formatTime } from '@/lib/format';
import type { DashboardTodayOrder } from '../types';
import { ArrowRight } from 'lucide-react';
import { SectionCard } from './SectionCard';

type Props = {
  orders: DashboardTodayOrder[]; // maksimal 10 terbaru
  total: number; // jumlah semua order hari ini
};

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('') || '?';

const MAX_ROWS = 5;    

const TodayOrdersCard = ({ orders, total }: Props) => (
  <SectionCard
    title="Order hari ini"
    description="Pesanan yang masuk sejak 00.00."
    action={total > 0 && (
      <Link
        to="/orders"
        className="flex shrink-0 items-center gap-1 rounded-sm text-sm font-medium text-primary outline-none hover:text-primary/80 focus-visible:ring-2 focus-visible:ring-ring"
      >
        Lihat semua ({total})
        <ArrowRight className="size-4" />
      </Link>
    )}
  >
    {orders.length === 0 ? (
      <div className="flex h-full min-h-56 flex-col items-center justify-center text-center">
        <img src="/no-data-found.png" alt="" className="size-28 object-contain" />
        <p className="mt-3 text-sm font-medium text-slate-900">Belum ada order hari ini</p>
        <p className="mt-1 text-xs text-slate-500">Order baru akan muncul di sini.</p>
      </div>
    ) : (
      <ul className="divide-y divide-slate-100">
        {orders.slice(0, MAX_ROWS).map((order) => (
          <li key={order.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <Avatar className="size-9 shrink-0">
              <AvatarFallback className="bg-pastel-pink-soft text-xs font-medium text-pastel-pink-text">
                {getInitials(order.customerName)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-900">{order.customerName}</p>
              <p className="mt-0.5 flex min-w-0 text-xs text-slate-500">
                <span className="truncate font-mono">{order.resi}</span>
                <span className="shrink-0 whitespace-pre"> · {order.itemCount} barang</span>
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1">
              <Badge className={order_status_class[order.status]}>
                {order_status_label[order.status]}
              </Badge>
              <span className="text-xs tabular-nums text-slate-500">
                {formatTime(order.createdAt)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    )}
  </SectionCard>
);

export default TodayOrdersCard;