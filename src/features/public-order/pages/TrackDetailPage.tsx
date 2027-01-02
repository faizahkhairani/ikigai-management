import { Link, useParams } from 'react-router-dom';
import OrderDetailSkeleton from '@/features/order/components/OrderDetailSkeleton';
import TrackedOrderCard from '../tracking/components/TrackedOrderCard';
import { useTrackedOrder } from '../tracking/hooks/useTrackedOrder';
import { ArrowLeft } from 'lucide-react';

const TrackDetailPage = () => {
  const { token = '' } = useParams();
  const { data: order, isLoading } = useTrackedOrder(token);

  if (isLoading) {
    return (
      <div className="ik-panel p-5">
        <OrderDetailSkeleton />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-destructive">Order tidak ditemukan.</p>
        <Link to="/track" className="text-sm underline">
          Cari order lewat nomor resi
        </Link>
      </div>
    );
  }

  return (
  <div className="flex flex-col gap-5">
    <Link
      to="/track"
      className="group inline-flex items-center gap-2 self-start text-ik-ink font-ik-title transition-colors hover:text-ik-ink"
    >
      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
      Cari order lainnya
    </Link>

    <TrackedOrderCard order={order} />
  </div>
);
};

export default TrackDetailPage;