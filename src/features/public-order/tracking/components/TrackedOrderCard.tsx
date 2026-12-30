import { Badge } from '@/components/ui/badge';
import {
  order_status_label,
  order_status_class,
  payment_status_label,
  payment_status_variant,
} from '@/features/order/constants';
import { customerLabel } from '@/lib/customer';
import { formatDate } from '@/lib/format';
import type { TrackedOrder } from '../../order-form/types';
import TrackingTimeline from './TrackingTimeline';

type Props = {
  order: TrackedOrder;
};

const SECTION = 'border-t-[1.5px] border-dashed border-pastel-purple-dark/70 py-6';
const TITLE = 'font-display text-lg font-semibold text-slate-800';


const TrackedOrderCard = ({ order }: Props) => (
  <article className="relative rounded-[18px] bg-white px-5 pt-9 shadow-[0_4px_16px_rgb(115_38_82/0.09)] sm:px-8">
    <header className="pb-6 flex justify-between items-start gap-3">
      <div className="">
        <h2 className="font-display text-2xl leading-tight font-semibold break-all text-pastel-blue-text tabular-nums sm:text-3xl">
          <span className="sr-only">Nomor resi </span>
          {order.resiThailand}
        </h2>
        <p className="mt-1.5 text-slate-600">
          {(order.customer.name || order.customer.identifier) && (
            <>
              Punya{' '}
              <b className="font-bold text-slate-800">{customerLabel(order.customer)}</b>,{' '}
            </>
          )}
          <span className="whitespace-nowrap first:capitalize">
            order {formatDate(order.createdAt)}
          </span>
        </p>

      </div>

      <div className="mt-4 flex flex-col items-end gap-2.5">
        <Badge
          className={`rounded-[10px] border-2 border-current/70 px-3 py-1.5 font-display text-[15px] font-semibold ${order_status_class[order.status]}`}
        >
          {order_status_label[order.status]}
        </Badge>
        <Badge
          variant={payment_status_variant[order.paymentStatus]}
          className="rounded-[10px] px-3 py-1.5 font-display text-[15px] font-semibold"
        >
          {payment_status_label[order.paymentStatus]}
        </Badge>
      </div>
    </header>

    {/* Order ditahan */}
    {order.isHeld && (
      <div className="mb-6 rounded-xl bg-red-50 px-4 py-3.5 text-sm text-red-800">
        <p className="font-display text-base font-semibold">Order ditahan sementara</p>
        {order.holdReason && <p className="mt-0.5">Alasan: {order.holdReason}</p>}
        <p className="mt-0.5">Hubungi admin untuk informasi lebih lanjut.</p>
      </div>
    )}

    {/* Perjalanan paket */}
    <section className={SECTION}>
      <h3 className={`mb-2 ${TITLE}`}>Perjalanan paket</h3>
      <TrackingTimeline status={order.status} statusLogs={order.statusLogs} />
    </section>

    {/* Barang */}
    <section className={SECTION}>
      <h3 className={`mb-3 ${TITLE}`}>{order.items.length} barang di order ini</h3>
      <ul className="space-y-3">
        {order.items.map((item) => (
          <li key={item.id} className="flex items-baseline gap-3">
            <span className="min-w-8 shrink-0 font-display font-semibold text-pastel-pink-text tabular-nums">
              {item.qty}×
            </span>
            <div className="min-w-0">
              <p className="font-semibold wrap-break-word text-slate-800">{item.name}</p>
              {item.note && (
                <p className="text-sm wrap-break-word text-slate-600">{item.note}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>

    {/* Foto dari gudang */}
    {order.proofImages.length > 0 && (
      <section className={SECTION}>
        <h3 className={`mb-4 ${TITLE}`}>Foto paket di gudang Thailand</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {order.proofImages.map((image, index) => (
            <a
              key={image.id}
              href={image.imageUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-white p-2 pb-6 shadow-[0_2px_10px_rgb(115_38_82/0.2)] transition-transform odd:-rotate-2 even:rotate-1 hover:rotate-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-pastel-blue-dark motion-reduce:transition-none"
            >
              <img
                src={image.imageUrl}
                alt={`Foto paket ${index + 1}, buka ukuran penuh`}
                loading="lazy"
                className="aspect-square w-full bg-pastel-blue-soft object-cover"
              />
            </a>
          ))}
        </div>
      </section>
    )}
  </article>
);

export default TrackedOrderCard;