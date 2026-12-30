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
    <div className="relative mx-auto w-full max-w-md rounded-[18px] bg-white px-5 pt-11 pb-5 text-center shadow-[0_4px_16px_rgb(115_38_82/0.09)] sm:px-8 sm:pb-7">
      <h1 className="font-display text-[28px] leading-tight font-bold text-balance text-pastel-blue-text">
        Order kamu sudah masuk!
      </h1>
      <p className="mt-2 text-[15px] leading-relaxed text-pretty text-slate-600">
        Simpan link di bawah untuk cek status kapan saja. Kalau hilang, cari
        pakai nomor resi, Nomor WhatsApp, atau Username mu di halaman Tracking.
      </p>

      {/* Link tracking */}
      <div className="mt-6 border-y-[1.5px] border-dashed border-pastel-purple-dark/70 py-5 text-left">
        <label htmlFor="tracking-url" className="text-sm font-bold text-slate-800">
          Link tracking kamu
        </label>
        <div className="mt-2 flex gap-2">
          <Input
            id="tracking-url"
            readOnly
            value={trackingUrl}
            onFocus={(e) => e.target.select()}
            className="h-12 min-w-0 flex-1 rounded-[14px] border-[1.5px] border-slate-200 bg-pastel-purple px-4 text-base text-ellipsis text-slate-800 shadow-none sm:text-sm"
          />
          <Button
            type="button"
            variant="outline"
            onClick={handleCopy}
            className="h-12 min-w-24 shrink-0 rounded-[14px] border-[1.5px] border-pastel-pink-text bg-white px-4 font-display text-[15px] font-semibold text-pastel-pink-text shadow-none hover:bg-pastel-pink hover:text-pastel-pink-text"
          >
            <span aria-live="polite">{copied ? 'Tersalin!' : 'Salin'}</span>
          </Button>
        </div>
      </div>

      <Link
        to={trackingPath}
        className="mt-6 flex h-13 w-full items-center justify-center rounded-full bg-pastel-pink-text font-display text-base font-semibold text-white shadow-[0_5px_0_#f8c8de] transition hover:bg-pink-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-pastel-blue-dark active:translate-y-0.75 active:shadow-[0_2px_0_#f8c8de]"
      >
        Lihat status order
      </Link>
      <Button
        type="button"
        variant="ghost"
        onClick={onNewOrder}
        className="mt-3 h-11 rounded-full px-5 font-display text-[15px] font-medium text-slate-600 hover:bg-pastel-pink hover:text-pastel-pink-text"
      >
        Buat order lagi
      </Button>
    </div>
  );
};

export default OrderSuccess;