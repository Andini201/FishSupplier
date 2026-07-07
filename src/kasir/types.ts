export type FishCategory = 'segar' | 'seafood';

export interface FishProduct {
  id: string;
  nama: string;
  kategori: FishCategory;
  hargaPerKg: number;
  gambar: string;
  deskripsi?: string;
  promo?: boolean;
  stockId?: string; // link ke FishStock.id di admin (Firestore collection `stok`)
}

/** FishProduct yang sudah digabung dengan data stok real-time dari admin. */
export interface FishProductLive extends FishProduct {
  stokTersedia?: number; // undefined = stok tidak dilacak (selalu bisa dipesan)
}

export interface CartItem {
  productId: string;
  nama: string;
  kualitas: string;
  kg: number;
  hargaPerKg: number;
  gambar: string;
  qty: number;
}

export type PaymentMethod = 'Transfer Bank' | 'COD (Bayar di Tempat)' | 'E-Wallet';

export type CashierOrderStatus = 'Diproses' | 'Dikirim' | 'Selesai';

export interface CashierOrderItem {
  nama: string;
  kg: number;
  hargaPerKg: number;
  qty: number;
  gambar: string;
}

export interface CashierOrder {
  id: string;
  tanggal: string;
  status: CashierOrderStatus;
  items: CashierOrderItem[];
  alamat: string;
  tanggalPengiriman: string;
  metodePembayaran: PaymentMethod;
  total: number;
}

export type ActiveScreen = 'katalog' | 'keranjang' | 'checkout' | 'pesanan' | 'akun';