import { useState } from 'react';
import { useBatches } from '@/features/batch/hooks/useBatch';
import OptionSelect from '@/features/order/components/OptionSelect';
import DashboardSkeleton from '../components/DashboardSkeleton';
import StatCard from '../components/StatCard';
import { useDashboard } from '../hooks/useDashboard';
import { useAuthStore } from '@/features/auth/store'
import { Package, CalendarCheck, PauseCircle, AlertTriangle } from 'lucide-react';
import { NeedsAttentionCard } from '../components/NeedsAttentionCard';
import StatusPipelineCard from '../components/StatusPipelineCard';
import TodayOrdersCard from '../components/TodayOrdersCard';

const DashboardPage = () => {
  const { profile } = useAuthStore();
  const [batchId, setBatchId] = useState<string | undefined>(undefined);

  const { batches } = useBatches(); // untuk pilihan batch, diambil dari cache
  const { data, isLoading, isFetching, error } = useDashboard(batchId);

  const cmp = data?.comparison

  if (error) return <p className="text-destructive">Gagal memuat dashboard.</p>;

  const showSkeleton = isLoading || isFetching;

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 space-y-1.5">
          <h1 className="wrap-break-word text-2xl font-semibold tracking-tight text-slate-900 lg:text-3xl">
            Halo, {profile?.name}
          </h1>
          <p className="text-sm text-slate-500 sm:text-base">
            {!showSkeleton && data?.batch ? (
              <>
                <span className="font-medium text-slate-900">{data.todayCount} order</span>{' '}
                masuk hari ini, {data.heldCount} ditahan, {data.byStatus.ISSUE} bermasalah.
              </>
            ) : (
              'Ringkasan aktivitas order terbaru.'
            )}
          </p>
        </div>

        <div className="flex min-w-0 items-center gap-3">
          {!showSkeleton && data?.batch?.status === 'active' && (
            <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-pastel-pink-text">
              <span className="size-2 rounded-full bg-pastel-pink-text ring-4 ring-pastel-pink-soft" />
              Aktif
            </span>
          )}
          <OptionSelect
            className="min-w-0"
            emptyLabel="Pilih batch..."
            value={batchId || (data?.batch?.id ?? '')}
            options={batches.map((batch) => ({
              value: batch.id,
              label: batch.status === 'closed' ? `${batch.name} · Ditutup` : batch.name,
            }))}
            onChange={setBatchId}
          />
        </div>
      </header>

      {showSkeleton && <DashboardSkeleton />}

      {!showSkeleton && data?.batch && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <StatCard
              title="Order aktif"
              value={data.totalOrders}
              hint="Total di batch ini"
              icon={Package}
              previous={cmp?.totalOrders.previous ?? null}
              compareLabel={
                cmp
                  ? `vs batch lalu (hari ke-${cmp.totalOrders.elapsedDays})`
                  : 'Belum ada pembanding'
              }
            />
            <StatCard
              title="Order hari ini"
              value={data.todayCount}
              hint="Sejak 00.00"
              icon={CalendarCheck}
              previous={cmp?.today?.previous ?? null}
              compareLabel="vs kemarin, jam yang sama"
            />
            <StatCard
              title="Ditahan"
              value={data.heldCount}
              hint={data.heldCount > 0 ? 'Menunggu pembayaran' : 'Tidak ada yang ditahan'}
              tone={data.heldCount > 0 ? 'amber' : 'mint'}
              icon={PauseCircle}
              compareLabel={data.heldCount > 0 ? 'Perlu di-follow up' : 'Aman'}
            />
            <StatCard
              title="Bermasalah"
              value={data.byStatus.ISSUE}
              hint={data.byStatus.ISSUE > 0 ? 'Perlu ditangani' : 'Tidak ada kendala'}
              tone={data.byStatus.ISSUE > 0 ? 'red' : 'mint'}
              icon={AlertTriangle}
              compareLabel={data.byStatus.ISSUE > 0 ? 'Perlu ditangani' : 'Aman'}
            />
          </div>

          {/* HP: attention → order → pipeline. Desktop: 3:2 */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="grid min-w-0 grid-cols-1">
              <TodayOrdersCard orders={data.todayOrders} total={data.todayCount} />
            </div>
            <div className="order-first grid min-w-0 grid-cols-1 lg:order-0">
              <NeedsAttentionCard batchId={data.batch.id} data={data.needsAttention} />
            </div>
          </div>

          <StatusPipelineCard byStatus={data.byStatus} />
        </div>
      )}
    </div>
  );
};

export default DashboardPage;