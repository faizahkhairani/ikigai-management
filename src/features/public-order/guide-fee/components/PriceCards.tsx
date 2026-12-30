interface PriceItem {
  label: string;
  price: string;
  unit: string;
}

export default function PriceCards({ items }: { items: PriceItem[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3">
      {items.map((item) => (
        <div key={item.label} className="box flex flex-col justify-between gap-1.5 p-3.5 max-[359px]:p-3 md:p-4">
          <dt className="text-sm leading-snug font-bold text-slate-600">{item.label}</dt>
          <dd>
            <span className="price text-[25px] leading-tight max-[389px]:text-xl md:text-[34px]">{item.price}</span>
            {item.unit && <span className="block text-sm text-slate-600 md:ml-1.5 md:inline-block">{item.unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
