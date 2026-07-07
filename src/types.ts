/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type OrderStatus = 'Dikirim' | 'Diproses' | 'Selesai';

export interface Order {
  id: string;
  pelanggan: string;
  item: string;
  total: number;
  ongkir: number;
  status: OrderStatus;
  tanggal: string;
}

export interface FishStock {
  id: string;
  nama: string;
  stok: number; // in kg
  threshold: number; // limit for STOK RENDAH
  hargaPerKg: number;
  gambar?: string; // URL gambar ikan (opsional)
}

export type ActiveTab = 'overview' | 'orders' | 'inventory' | 'reports';
