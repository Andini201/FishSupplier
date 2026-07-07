import { CashierOrder, FishProduct } from './types';

export const CATALOG: FishProduct[] = [
  {
    id: 'p-bandeng',
    nama: 'Bandeng',
    kategori: 'segar',
    hargaPerKg: 65000,
    gambar: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=300&q=80',
    deskripsi: 'Tangkapan Segar',
    stockId: 'st-01',
  },
  {
    id: 'p-kakap',
    nama: 'Kakap',
    kategori: 'segar',
    hargaPerKg: 65000,
    gambar: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=300&q=80',
    deskripsi: 'Kualitas Premium',
    stockId: 'st-02',
  },
  {
    id: 'p-teri',
    nama: 'Teri Segar',
    kategori: 'segar',
    hargaPerKg: 45000,
    gambar: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=300&q=80',
    deskripsi: 'Teri Medan Asli',
    stockId: 'st-03',
  },
  {
    id: 'p-tiram',
    nama: 'Tiram Pasifik',
    kategori: 'seafood',
    hargaPerKg: 150000,
    gambar: 'https://images.unsplash.com/photo-1606850780554-b55ea4dd0b70?w=300&q=80',
    deskripsi: 'Penawaran Khusus',
    promo: true,
  },
];

export const INITIAL_CASHIER_ORDERS: CashierOrder[] = [
  {
    id: '001234',
    tanggal: '2025-10-24',
    status: 'Diproses',
    alamat: 'Hotel Grand Preanger, Jl. Asia Afrika No. 81, Bandung, 40111',
    tanggalPengiriman: '2025-10-25',
    metodePembayaran: 'Transfer Bank',
    total: 490000,
    items: [
      { nama: 'Ikan Bandeng', kg: 5, hargaPerKg: 65000, qty: 1, gambar: CATALOG[0].gambar },
      { nama: 'Ikan Kakap', kg: 3, hargaPerKg: 55000, qty: 1, gambar: CATALOG[1].gambar },
    ],
  },
  {
    id: '001233',
    tanggal: '2025-10-23',
    status: 'Dikirim',
    alamat: 'Hotel Grand Preanger, Jl. Asia Afrika No. 81, Bandung, 40111',
    tanggalPengiriman: '2025-10-24',
    metodePembayaran: 'Transfer Bank',
    total: 450000,
    items: [
      { nama: 'Tiram Pasifik (Lusin), Sambal Matah', kg: 2, hargaPerKg: 225000, qty: 1, gambar: CATALOG[3].gambar },
    ],
  },
  {
    id: '001232',
    tanggal: '2025-10-22',
    status: 'Selesai',
    alamat: 'Hotel Grand Preanger, Jl. Asia Afrika No. 81, Bandung, 40111',
    tanggalPengiriman: '2025-10-23',
    metodePembayaran: 'Transfer Bank',
    total: 520000,
    items: [
      { nama: 'Ikan Nila Lokal, Jeruk Nipis', kg: 3, hargaPerKg: 173333, qty: 1, gambar: CATALOG[2].gambar },
    ],
  },
];
