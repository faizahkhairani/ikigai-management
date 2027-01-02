import { useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import OrderSuccess from '../components/OrderSuccess';
import PublicOrderForm from '../order-form/components/PublicOrderForm';
import { useOrderAvailability } from '../hooks/useOrderAvailability';
import { useSubmitPublicOrder } from '../hooks/useSubmitPublicOrder';
import PageHeading from '../components/PageHeading';
import { TERMS } from '../order-form/term';

const PublicOrderPage = () => {
  const [trackingToken, setTrackingToken] = useState<string | null>(null);
  const { data: availability, isLoading, error } = useOrderAvailability();
  const submit = useSubmitPublicOrder();

  if (trackingToken) {
    return <OrderSuccess trackingToken={trackingToken} onNewOrder={() => setTrackingToken(null)} />;
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeading title="[sharing bagasi] BKK - INA by Ikigai">Mohon dibaca & diperhatikan sampai akhir agar tidak terjadi miskomunikasi</PageHeading>

      <section className="ik-form-scope ik-terms px-4 py-6 text-sm leading-[1.45] md:px-6" aria-labelledby="ik-terms-title">
        <h2 id="ik-terms-title" className="font-ik-title text-lg text-ik-ink">Terms & Condition</h2>
        <ul className="my-3 space-y-1.5">{TERMS.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="font-bold text-ik-ink">Mengisi Form = Menyetujui TnC yang berlaku</p>
      </section>

      {isLoading && (
        <div className="flex flex-col ik-form-scope ik-panel-star gap-4 px-4 py-5">
          <Skeleton className="h-9 w-full rounded-full bg-ik-lilac" />
          <Skeleton className="h-9 w-full rounded-full bg-ik-lilac" />
          <Skeleton className="h-24 w-full rounded-full bg-ik-lilac" />
        </div>
      )}

      {error && (
        <p className="text-sm text-destructive">Gagal memuat form. Coba muat ulang halaman.</p>
      )}

      {availability && !availability.isOpen && (
        <div className="ik-panel p-5 text-base text-center font-ik-title text-ik-ink">
          Batch titipan sedang ditutup. Pantau info batch berikutnya lewat WhatsApp kami.
        </div>
      )}

      {availability?.isOpen && (
        <>
          {/* <p className="text-sm text-muted-foreground">Batch aktif: {availability.batchName}</p> */}
          <PublicOrderForm onSubmit={submit.mutateAsync} onSuccess={setTrackingToken} />
        </>
      )}
    </div>
  );
};

export default PublicOrderPage;