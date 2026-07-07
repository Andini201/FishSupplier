/**
 * Service bersama untuk collection Firestore `pesanan`.
 * Kasir menulis pesanan baru lewat sini, Admin membaca & mengubah status
 * lewat sini juga — jadi keduanya selalu melihat data yang sama secara real-time.
 */
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';

export type PesananStatus = 'Diproses' | 'Dikirim' | 'Selesai';

export interface PesananItem {
  nama: string;
  kg?: number;
  hargaPerKg?: number;
  qty: number;
  gambar?: string;
}

export interface PesananDoc {
  source: 'kasir' | 'admin';
  nama_pemesan: string;
  alamat_pengiriman: string;
  tanggal_pengiriman: string;
  metode_pembayaran: string;
  items: PesananItem[];
  total_harga: number;
  ongkir: number;
  status_pesanan: PesananStatus;
  createdAt?: unknown;
}

export interface PesananWithId extends PesananDoc {
  id: string;
}

const COLLECTION_NAME = 'pesanan';

/** Dengarkan perubahan collection `pesanan` secara real-time (terbaru di atas). */
export function subscribePesanan(callback: (list: PesananWithId[]) => void) {
  const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as PesananDoc) }));
      callback(list);
    },
    (error) => {
      console.error('Gagal memuat data pesanan dari Firestore:', error);
    }
  );
}

/** Simpan pesanan baru (dipanggil dari Kasir saat konfirmasi, atau Admin saat input manual). */
export async function createPesanan(data: PesananDoc) {
  return addDoc(collection(db, COLLECTION_NAME), {
    ...data,
    createdAt: serverTimestamp(),
  });
}

/** Ubah status pesanan (dipakai Admin: Diproses → Dikirim → Selesai). */
export async function updateStatusPesanan(id: string, status: PesananStatus) {
  return updateDoc(doc(db, COLLECTION_NAME, id), { status_pesanan: status });
}

/** Hapus pesanan. */
export async function deletePesananById(id: string) {
  return deleteDoc(doc(db, COLLECTION_NAME, id));
}
