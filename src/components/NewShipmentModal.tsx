/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Calculator, Plus, CircleAlert } from 'lucide-react';
import { Order, OrderStatus, FishStock } from '../types';

interface NewShipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddOrder: (order: Order) => void;
  stocks: FishStock[];
}

export default function NewShipmentModal({
  isOpen,
  onClose,
  onAddOrder,
  stocks,
}: NewShipmentModalProps) {
  const [pelanggan, setPelanggan] = useState('');
  const [selectedFishId, setSelectedFishId] = useState(stocks[0]?.id || '');
  const [weight, setWeight] = useState<number>(5);
  const [status, setStatus] = useState<OrderStatus>('Diproses');
  const [customItemText, setCustomItemText] = useState('');
  const [useCustomItem, setUseCustomItem] = useState(false);
  const [ongkir, setOngkir] = useState<number>(0);
  const [customTotal, setCustomTotal] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState('');

  // Auto calculate estimated price if not using custom total
  const selectedFish = stocks.find((s) => s.id === selectedFishId);
  const calculatedTotal = selectedFish ? selectedFish.hargaPerKg * weight : 0;

  useEffect(() => {
    if (stocks.length > 0 && !selectedFishId) {
      setSelectedFishId(stocks[0].id);
    }
  }, [stocks, selectedFishId]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pelanggan.trim()) {
      setErrorMsg('Nama pelanggan harus diisi!');
      return;
    }

    let finalItemText = '';
    let finalTotal = 0;

    if (useCustomItem) {
      if (!customItemText.trim()) {
        setErrorMsg('Deskripsi item kustom harus diisi!');
        return;
      }
      finalItemText = customItemText;
      const parsedTotal = parseFloat(customTotal.replace(/[^0-9]/g, ''));
      if (isNaN(parsedTotal) || parsedTotal <= 0) {
        setErrorMsg('Silakan masukkan total nominal pembayaran yang valid!');
        return;
      }
      finalTotal = parsedTotal;
    } else {
      if (!selectedFish) {
        setErrorMsg('Silakan pilih jenis ikan!');
        return;
      }
      if (weight <= 0) {
        setErrorMsg('Berat harus lebih dari 0 kg!');
        return;
      }
      finalItemText = `${selectedFish.nama.replace('Ikan ', '')} (${weight}kg)`;
      finalTotal = calculatedTotal;
    }

    const orderIdNumeric = Math.floor(1000 + Math.random() * 9000);
    const newOrder: Order = {
      id: `TF-${orderIdNumeric}`,
      pelanggan: pelanggan.trim(),
      item: finalItemText,
      total: finalTotal,
      ongkir: ongkir,
      status: status,
      tanggal: new Date().toISOString().split('T')[0],
    };

    onAddOrder(newOrder);
    setPelanggan('');
    setWeight(5);
    setStatus('Diproses');
    setCustomItemText('');
    setUseCustomItem(false);
    setOngkir(0);
    setCustomTotal('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs transition-opacity">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-sand-200 overflow-hidden text-sand-900 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-sand-100 border-b border-sand-200">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-sage-600 text-white rounded-xl">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-sand-900 font-display"> Shipment Baru</h3>
              <p className="text-xs text-sand-700">Buat pesanan atau pengiriman ikan baru</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-sand-700 hover:text-sand-900 hover:bg-sand-200 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {errorMsg && (
            <div className="flex items-center gap-2 p-3 bg-red-50 text-red-800 rounded-xl border border-red-200 text-sm">
              <CircleAlert className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Nama Pelanggan */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-sand-700 mb-2">
              Nama Pelanggan
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Hotel Grand Preanger, Pasar Modern"
              value={pelanggan}
              onChange={(e) => setPelanggan(e.target.value)}
              className="w-full px-4 py-3 bg-sand-50 border border-sand-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-600 focus:border-transparent text-sm transition-all"
            />
          </div>

          {/* Item Selector Toggle */}
          <div className="flex items-center justify-between py-1 border-b border-sand-100">
            <span className="text-xs font-semibold uppercase tracking-wider text-sand-700">
              Jenis Item Pengiriman
            </span>
            <div className="flex bg-sand-100 p-0.5 rounded-lg text-xs font-medium">
              <button
                type="button"
                onClick={() => {
                  setUseCustomItem(false);
                  setErrorMsg('');
                }}
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                  !useCustomItem
                    ? 'bg-white shadow-xs text-sage-700 font-semibold'
                    : 'text-sand-700 hover:text-sand-900'
                }`}
              >
                Pilih Dari Stok
              </button>
              <button
                type="button"
                onClick={() => {
                  setUseCustomItem(true);
                  setErrorMsg('');
                }}
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                  useCustomItem
                    ? 'bg-white shadow-xs text-sage-700 font-semibold'
                    : 'text-sand-700 hover:text-sand-900'
                }`}
              >
                Teks Kustom
              </button>
            </div>
          </div>

          {!useCustomItem ? (
            <div className="grid grid-cols-2 gap-4">
              {/* Select Fish */}
              <div>
                <label className="block text-xs font-semibold text-sand-700 mb-1.5">
                  Pilih Ikan
                </label>
                <select
                  value={selectedFishId}
                  onChange={(e) => setSelectedFishId(e.target.value)}
                  className="w-full px-3 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sage-600"
                >
                  {stocks.map((fish) => (
                    <option key={fish.id} value={fish.id}>
                      {fish.nama} (Rp {fish.hargaPerKg.toLocaleString('id-ID')}/kg)
                    </option>
                  ))}
                </select>
                {selectedFish && (
                  <span className="text-[10px] text-sage-700 mt-1 block">
                    Stok Tersedia: <b className="font-semibold">{selectedFish.stok} kg</b>
                  </span>
                )}
              </div>

              {/* Weight */}
              <div>
                <label className="block text-xs font-semibold text-sand-700 mb-1.5">
                  Jumlah Berat (kg)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={weight || ''}
                  onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sage-600"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Custom Item Text */}
              <div>
                <label className="block text-xs font-semibold text-sand-700 mb-1.5">
                  Deskripsi Item (Contoh: Gurame (10kg) & Bawal (5kg))
                </label>
                <input
                  type="text"
                  placeholder="Masukkan rincian item pengiriman"
                  value={customItemText}
                  onChange={(e) => setCustomItemText(e.target.value)}
                  className="w-full px-4 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sage-600"
                />
              </div>

              {/* Custom Total Nominal */}
              <div>
                <label className="block text-xs font-semibold text-sand-700 mb-1.5">
                  Total Nilai (Rp)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 1500000"
                  value={customTotal}
                  onChange={(e) => setCustomTotal(e.target.value)}
                  className="w-full px-4 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sage-600"
                />
              </div>
            </div>
          )}

          {/* Shipping fee & Status */}
          <div className="grid grid-cols-2 gap-4">
            {/* Shipping fee (Ongkir) */}
            <div>
              <label className="block text-xs font-semibold text-sand-700 mb-1.5">
                Ongkir (Rp)
              </label>
              <input
                type="number"
                min="0"
                step="5000"
                value={ongkir || ''}
                onChange={(e) => setOngkir(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sage-600"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-xs font-semibold text-sand-700 mb-1.5">
                Status Awal
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as OrderStatus)}
                className="w-full px-3 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sage-600"
              >
                <option value="Diproses">Diproses</option>
                <option value="Dikirim">Dikirim</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>
          </div>

          {/* Pricing Assist Area */}
          {!useCustomItem && selectedFish && (
            <div className="p-4 bg-sage-50 border border-sage-200 rounded-2xl flex items-center justify-between text-xs transition-all">
              <div className="flex items-center gap-2 text-sage-800">
                <Calculator className="w-4 h-4 text-sage-600" />
                <span>
                  Estimasi: {weight} kg × Rp {selectedFish.hargaPerKg.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-sand-700 block">Total Pembayaran</span>
                <span className="font-semibold text-sm text-sage-700">
                  Rp {(calculatedTotal + ongkir).toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2 text-sm justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sand-700 border border-sand-300 rounded-xl hover:bg-sand-100 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-sage-600 text-white font-semibold rounded-xl hover:bg-sage-700 flex items-center gap-1.5 transition-all shadow-md active:scale-98 cursor-pointer"
            >
              Simpan Shipments
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
