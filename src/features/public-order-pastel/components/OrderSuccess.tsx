import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';

type Props = {
  trackingToken: string;
  onNewOrder: () => void;
};

const OrderSuccess = ({ trackingToken, onNewOrder }: Props) => {
  const [copied, setCopied] = useState(false);
  const trackingPath = `/track/${trackingToken}`;
  const trackingUrl = `${window.location.origin}${trackingPath}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(trackingUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.add({ type: 'error', description: 'Gagal menyalin, salin manual ya.' });
    }
  };

  return (
    <div className="ik-form-scope ik-panel-star relative mx-auto! w-full max-w-md px-5 pt-9 pb-5 text-center sm:px-8 sm:pb-7">
      <h1 className="font-ik-title lg:text-[28px] text-2xl leading-tight text-balance text-ik-title">
        Order kamu sudah masuk!
      </h1>
      <p className="mt-2 lg:text-[15px] text-[13px] leading-relaxed text-pretty text-ik-ink">
        Simpan link di bawah untuk cek status kapan saja. Kalau link-nya hilang,
        buka halaman Tracking lalu cari pakai <strong>username yang kamu isi di form ini</strong> atau
        nomor resi.
      </p>

      {/* Link tracking */}
      <div className="mt-6 border-y-[5px] border-dotted border-[#e3d6f3] py-5 text-left">
        <label htmlFor="tracking-url" className="text-sm font-bold text-ik-ink">
          Link tracking kamu
        </label>
        <div className="mt-2 flex gap-2">
          <Input
            id="tracking-url"
            readOnly
            value={trackingUrl}
            onFocus={(e) => e.target.select()}
            className="ik-input min-w-0 flex-1 text-ellipsis"
          />
          <Button
            type="button"
            variant="outline"
            onClick={handleCopy}
            className="ik-btn-line h-12 min-w-24 shrink-0 px-4 text-[15px]"
          >
            <span aria-live="polite">{copied ? 'Tersalin!' : 'Salin'}</span>
          </Button>
        </div>
      </div>

      <Link
        to={trackingPath}
        className="mt-6 flex h-13 w-full items-center ik-btn ik-btn-main justify-center text-base transition focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ik-title"
      >
        Lihat status order
      </Link>
      <Button
        type="button"
        variant="ghost"
        onClick={onNewOrder}
        className="mt-3 h-11 rounded-full px-5 font-ik-title text-[15px] text-ik-mut hover:bg-ik-blush hover:text-ik-rose"
      >
        Buat order lagi
      </Button>
    </div>
  );
};

export default OrderSuccess;