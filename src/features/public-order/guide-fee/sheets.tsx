import type { ReactNode } from 'react';
import BulletList from './components/BulletList';
import PriceCards from './components/PriceCards';
import PriceTable from './components/PriceTable';
import { ADMIN_WA, HANDCARRY_PRICES, INCLUDED, PHOTO_TABLE, PRINT_TABLE, SHOPS, WAREHOUSE_EXTRAS, WAREHOUSE_PRICES, WEIGHT_RULES } from './data';

export interface Sheet {
  id: string;
  no: string;
  tab: string;
  title: string;
  part?: string;
  intro: string;
  color: string;
  body: ReactNode;
}

export const SHEETS: Sheet[] = [
  {
    id: 'personal-order',
    no: '01',
    tab: 'Personal Order',
    title: 'Personal Order',
    intro: 'Toko yang bisa dititip dan apa saja yang sudah termasuk di harga.',
    color: 'bg-[#FFFFFF]',
    body: (
      <>
        <div className="grid gap-2.5">
          <h3 className="subtitle">Toko</h3>
          <ul className="flex flex-wrap gap-1.5 md:gap-2">
            {SHOPS.map((shop) => (
              <li key={shop} className="rounded-full border border-slate-200 bg-pastel-pink px-3 py-1 text-sm font-semibold text-slate-800">{shop}</li>
            ))}
          </ul>
          <p>
            Toko atau produk lain?{' '}
            {ADMIN_WA ? (
              <a className="focus-ring font-bold text-pastel-pink-text underline underline-offset-2" href={`https://wa.me/${ADMIN_WA}`} target="_blank" rel="noreferrer" draggable={false}>Hubungi admin</a>
            ) : (
              <b className="text-pastel-pink-text">Hubungi admin</b>
            )}
          </p>
        </div>
        <div className="grid gap-2.5 border-t border-slate-200 pt-4">
          <h3 className="subtitle">Harga nett sudah termasuk</h3>
          <BulletList items={INCLUDED} />
        </div>
        <p className="note">*Kurs baht mengikuti kurs harian.</p>
      </>
    ),
  },
  {
    id: 'warehouse',
    no: '02',
    tab: 'Warehouse',
    title: 'Biaya Warehouse',
    intro: 'Dihitung per resi yang tiba di warehouse.',
    color: 'bg-[#EAF6FF]',
    body: (
      <>
        <PriceCards items={WAREHOUSE_PRICES} />
        <div className="box p-3.5 md:p-4">
          <h3 className="subtitle">Layanan tambahan (optional)</h3>
          <dl className="mt-1 divide-y divide-slate-200">
            {WAREHOUSE_EXTRAS.map((item) => (
              <div key={item.label} className="flex items-baseline justify-between gap-3 py-2.5 last:pb-0">
                <dt>{item.label}</dt>
                <dd className="shrink-0 text-right">
                  <span className="price text-lg">{item.price}</span> <span className="text-[13px] text-slate-600">{item.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="note">Foto barang tiba sudah termasuk. Foto berjajar tersedia jika diminta.</p>
      </>
    ),
  },
  {
    id: 'handcarry',
    no: '03',
    tab: 'Handcarry',
    title: 'Biaya Handcarry',
    intro: 'Dihitung berdasarkan berat barang.',
    color: 'bg-[#FFF8D9]',
    body: (
      <>
        <PriceCards items={HANDCARRY_PRICES} />
        <div className="box grid gap-2.5 p-3.5 md:p-4">
          <h3 className="subtitle">Perhitungan berat</h3>
          <BulletList items={WEIGHT_RULES} />
        </div>
      </>
    ),
  },
  {
    id: 'paperbased-1',
    no: '04',
    tab: 'Paperbased',
    title: 'Harga Paperbased',
    part: '1/2',
    intro: 'Makin banyak jumlahnya, makin murah satuannya.',
    color: 'bg-[#F3EEFF]',
    body: <PriceTable title="PC / CC / Pola / 4-cut Photo" {...PHOTO_TABLE} />,
  },
  {
    id: 'paperbased-2',
    no: '04',
    tab: 'Paperbased',
    title: 'Harga Paperbased',
    part: '2/2',
    intro: 'Makin banyak jumlahnya, makin murah satuannya.',
    color: 'bg-[#F3EEFF]',
    body: (
      <>
        <PriceTable title="Postcard / Artprint / Poster" {...PRINT_TABLE} />
        <p className="note">*Harga dalam rupiah. Pastikan detail produk dan jumlah pesanan sudah sesuai sebelum checkout.</p>
      </>
    ),
  },
];

export const TABS = SHEETS.filter((s, i) => i === 0 || SHEETS[i - 1].tab !== s.tab).map((s) => ({ label: s.tab, index: SHEETS.indexOf(s) }));
export const COUNT = SHEETS.length;
export const LAST = COUNT - 1;
