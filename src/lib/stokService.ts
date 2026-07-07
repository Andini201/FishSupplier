/**
 * Service bersama untuk collection Firestore `stok`.
 * Admin membaca & mengubah stok lewat sini (restock, ubah harga/threshold/gambar,
 * tambah ikan baru). Kasir cukup membaca (subscribe) untuk menampilkan harga &
 * ketersediaan stok terkini di katalog — semuanya real-time via onSnapshot,
 * jadi admin dan kasir selalu melihat data yang sama walau device berbeda.
 */
import {
  addDoc,
  collection,
  doc,
  getDocs,
  increment,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';

export interface StokDoc {
  nama: string;
  stok: number; // dalam kg
  threshold: number; // batas untuk status "Stok Rendah"
  hargaPerKg: number;
  gambar?: string;
}

export interface StokWithId extends StokDoc {
  id: string;
}

const COLLECTION_NAME = 'stok';

/** Dengarkan perubahan collection `stok` secara real-time. */
export function subscribeStok(callback: (list: StokWithId[]) => void) {
  const q = query(collection(db, COLLECTION_NAME), orderBy('nama'));
  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as StokDoc) }));
      callback(list);
    },
    (error) => {
      console.error('Gagal memuat data stok dari Firestore:', error);
    }
  );
}

/**
 * Isi data awal HANYA jika collection `stok` masih kosong.
 * Dipakai sekali di App admin supaya data lama (mockData.INITIAL_STOCKS)
 * tetap ada saat pertama kali migrasi ke Firestore, tanpa menimpa data
 * yang sudah pernah diubah admin.
 */
export async function seedStokIfEmpty(initialStocks: StokWithId[]) {
  const snapshot = await getDocs(collection(db, COLLECTION_NAME));
  if (!snapshot.empty) return;

  await Promise.all(
    initialStocks.map(({ id, ...rest }) => setDoc(doc(db, COLLECTION_NAME, id), rest))
  );
}

/** Tambah jenis ikan baru (dipakai Admin: form "Tambah Jenis Ikan Baru"). */
export async function addStok(data: StokDoc) {
  return addDoc(collection(db, COLLECTION_NAME), data);
}

/** Update field tertentu saja (harga, threshold, atau gambar). */
export async function updateStokField(id: string, data: Partial<StokDoc>) {
  return updateDoc(doc(db, COLLECTION_NAME, id), data);
}

/**
 * Tambah/kurangi stok secara atomik (aman dari race condition, misal dua
 * kasir checkout bersamaan). Pakai angka negatif untuk mengurangi stok.
 */
export async function incrementStok(id: string, amount: number) {
  return updateDoc(doc(db, COLLECTION_NAME, id), { stok: increment(amount) });
}