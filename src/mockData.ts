/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Order, FishStock } from './types';

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'TF-9021',
    pelanggan: 'Hotel Grand Preanger',
    item: 'Bandeng (5kg) & Kakap (3kg)',
    total: 490000,
    ongkir: 0,
    status: 'Dikirim',
    tanggal: '2025-10-24',
  },
  {
    id: 'TF-9020',
    pelanggan: 'Hotel Santika',
    item: 'Kakap Merah (25kg)',
    total: 2125000,
    ongkir: 0,
    status: 'Diproses',
    tanggal: '2025-10-24',
  },
  {
    id: 'TF-9019',
    pelanggan: 'Pasar Modern BSD',
    item: 'Teri Medan (5kg)',
    total: 450000,
    ongkir: 0,
    status: 'Selesai',
    tanggal: '2025-10-23',
  },
  {
    id: 'TF-9018',
    pelanggan: 'Warung Ikan Bakar 88',
    item: 'Bandeng (15kg)',
    total: 1200000,
    ongkir: 0,
    status: 'Dikirim',
    tanggal: '2025-10-23',
  },
  {
    id: 'TF-9017',
    pelanggan: 'Resto Kuring Laut',
    item: 'Kakap Merah (10kg) & Teri (5kg)',
    total: 1100000,
    ongkir: 15000,
    status: 'Selesai',
    tanggal: '2025-10-22',
  },
  {
    id: 'TF-9016',
    pelanggan: 'Catering Selera Ibu',
    item: 'Bandeng (30kg)',
    total: 2400000,
    ongkir: 30000,
    status: 'Selesai',
    tanggal: '2025-10-21',
  },
];

export const INITIAL_STOCKS: FishStock[] = [
  {
    id: 'st-01',
    nama: 'Ikan Bandeng',
    stok: 142,
    threshold: 30,
    hargaPerKg: 80000,
  },
  {
    id: 'st-02',
    nama: 'Ikan Kakap',
    stok: 24,
    threshold: 50, // triggers STOK RENDAH because 24 < 50
    hargaPerKg: 85000,
  },
  {
    id: 'st-03',
    nama: 'Ikan Teri',
    stok: 121,
    threshold: 20,
    hargaPerKg: 90000,
  },
  {
    id: 'st-04',
    nama: 'Kakap Merah',
    stok: 55,
    threshold: 30,
    hargaPerKg: 110000,
  },
  {
    id: 'st-05',
    nama: 'Ikan Tuna',
    stok: 18,
    threshold: 25, // triggers STOK RENDAH
    hargaPerKg: 150000,
  },
];
