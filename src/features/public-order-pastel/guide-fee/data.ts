export const ADMIN_WA: string = '';

export const SHOPS = ['Shopee', 'SHEIN', 'Lazada', 'TikTok Shop', 'LINE Shopping', 'GMMTV Shop', 'Big C', '7-Eleven', 'Tofu', 'EveandBoy', 'Moshi Moshi', 'Navori', 'After You'];

export const INCLUDED = ['Harga produk', 'Biaya checkout / transfer baht', 'Fee jastip', 'Biaya warehouse dan handcarry'];

export const WAREHOUSE_PRICES = [
  { label: 'SMALL', price: 'Rp7.000', unit: '/ resi' },
  { label: 'BIG', price: 'Rp10.000', unit: '/ resi' },
];

export const WAREHOUSE_EXTRAS = [
  { label: 'Video unboxing', price: '+Rp5.000', unit: '/ resi' },
  { label: 'Unsealed / take inclusion', price: '+Rp5.000', unit: '/ barang' },
];

export const HANDCARRY_PRICES = [
  { label: 'Berat barang', price: 'Rp135.000', unit: 'per kg' },
  { label: 'Barang bulky (P\u00a0×\u00a0L\u00a0×\u00a0T)', price: 'Rp6.000', unit: '' },
];

export const WEIGHT_RULES = [
  'Minimal perhitungan 500 gram.',
  'Berat di bawah 100 gram dibulatkan ke 100 gram.',
  'Berat mulai 100 gram dibulatkan ke atas per 500 gram.',
  'Paperbased dan beberapa merchandise dihitung per pcs.',
];

export const PHOTO_TABLE = {
  columns: ['1–25', '26–50', '>50'],
  rows: [
    { label: 'Satuan', prices: ['Rp5.000', 'Rp4.000', 'Rp3.500'] },
    { label: 'Set isi 10', prices: ['Rp10.000', 'Rp8.000', 'Rp7.000'] },
    { label: 'Set isi 20', prices: ['Rp15.000', 'Rp13.000', 'Rp12.000'] },
    { label: 'Set isi 35', prices: ['Rp20.000', 'Rp18.000', 'Rp17.000'] },
  ],
};

export const PRINT_TABLE = {
  columns: ['1–10', '>10'],
  rows: [
    { label: 'A6', prices: ['Rp7.000', 'Rp6.000'] },
    { label: 'A5', prices: ['Rp10.000', 'Rp8.000'] },
    { label: 'A4', prices: ['Rp15.000', 'Rp13.000'] },
  ],
};
