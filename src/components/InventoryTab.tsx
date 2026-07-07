/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Boxes,
  Plus,
  Coins,
  TriangleAlert,
  Edit2,
  ChevronRight,
  TrendingUp,
  CircleCheck,
  Scale,
  RefreshCw,
} from 'lucide-react';
import { FishStock } from '../types';

interface InventoryTabProps {
  stocks: FishStock[];
  onRestock: (id: string, amount: number) => void;
  onUpdateThreshold: (id: string, threshold: number) => void;
  onUpdatePrice: (id: string, price: number) => void;
  onUpdateGambar: (id: string, gambar: string) => void;
  onAddNewFish: (fish: Omit<FishStock, 'id'>) => void;
}

export default function InventoryTab({
  stocks,
  onRestock,
  onUpdateThreshold,
  onUpdatePrice,
  onUpdateGambar,
  onAddNewFish,
}: InventoryTabProps) {
  const [activeFishId, setActiveFishId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  
  // States of input forms
  const [newFishNama, setNewFishNama] = useState('');
  const [newFishStok, setNewFishStok] = useState<number>(100);
  const [newFishThreshold, setNewFishThreshold] = useState<number>(30);
  const [newFishHarga, setNewFishHarga] = useState<number>(80000);
  const [newFishGambar, setNewFishGambar] = useState<string>('');

  // States for inline edits
  const [editPriceVal, setEditPriceVal] = useState<string>('');
  const [editThresholdVal, setEditThresholdVal] = useState<string>('');
  const [editGambarVal, setEditGambarVal] = useState<string>('');
  const [restockVal, setRestockVal] = useState<string>('20');

  const handleFileToBase64 = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  // Batasi ukuran file, misal max 500KB biar aman untuk Firestore (limit 1MB per dokumen)
  if (file.size > 500 * 1024) {
    alert('Ukuran gambar terlalu besar! Maksimal 500KB.');
    e.target.value = '';
    return;
  }

  const reader = new FileReader();
  reader.onloadend = () => {
    setNewFishGambar(reader.result as string);
  };
  reader.readAsDataURL(file);
};

  // Handler khusus buat upload gambar di panel edit inline "Atur Tarif"
  const handleEditFileToBase64 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 500 * 1024) {
      alert('Ukuran gambar terlalu besar! Maksimal 500KB.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setEditGambarVal(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAddNewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFishNama.trim()) return;

    onAddNewFish({
      nama: newFishNama.trim().startsWith('Ikan ') ? newFishNama.trim() : `Ikan ${newFishNama.trim()}`,
      stok: newFishStok,
      threshold: newFishThreshold,
      hargaPerKg: newFishHarga,
      gambar: newFishGambar.trim() || undefined,
    });

    setNewFishNama('');
    setNewFishStok(100);
    setNewFishThreshold(30);
    setNewFishHarga(80000);
    setNewFishGambar('');
    setIsAddingNew(false);
  };

  return (
    <div className="space-y-6 text-sand-900 select-none animate-in fade-in duration-200">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-sand-200/60 shadow-xs">
        <div>
          <h3 className="text-lg font-bold font-display text-sand-950">Kelola Gudang Ikan</h3>
          <p className="text-xs text-sand-700">Tingkatkan stok ikan, sesuaikan tarif ekspor/grosir, dan kelola batas minimum pengadaan.</p>
        </div>
        <button
          onClick={() => setIsAddingNew(!isAddingNew)}
          className="px-4.5 py-3 bg-sage-600 text-white font-semibold text-xs rounded-xl hover:bg-sage-700 cursor-pointer transition-all flex items-center gap-1.5 shadow-sm active:scale-98 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Jenis Ikan Baru</span>
        </button>
      </div>

      {/* Adding form drawer modal inline */}
      {isAddingNew && (
        <form
          onSubmit={handleAddNewSubmit}
          className="bg-sand-100 p-6 rounded-3xl border border-sand-250 animate-in slide-in-from-top duration-200 grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
        >
          <div>
            <label className="block text-[11px] font-bold text-sand-800 uppercase mb-2">Nama Spesies Ikan</label>
            <input
              type="text"
              required
              placeholder="Contoh: Gurame, Bawal, Salmon"
              value={newFishNama}
              onChange={(e) => setNewFishNama(e.target.value)}
              className="w-full px-4.5 py-2.5 bg-white border border-sand-250 rounded-xl text-xs text-sand-900 focus:outline-none focus:ring-2 focus:ring-sage-600"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-sand-800 uppercase mb-2">Harga Grosir (Per Kg)</label>
            <input
              type="number"
              min="1000"
              step="5000"
              required
              value={newFishHarga}
              onChange={(e) => setNewFishHarga(parseInt(e.target.value) || 0)}
              className="w-full px-4.5 py-2.5 bg-white border border-sand-250 rounded-xl text-xs text-sand-900 focus:outline-none focus:ring-2 focus:ring-sage-600"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-sand-800 uppercase mb-2">Stok Masuk Awal (kg)</label>
            <input
              type="number"
              min="0"
              required
              value={newFishStok}
              onChange={(e) => setNewFishStok(parseFloat(e.target.value) || 0)}
              className="w-full px-4.5 py-2.5 bg-white border border-sand-250 rounded-xl text-xs text-sand-950 focus:outline-none focus:ring-2 focus:ring-sage-600"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-sand-800 uppercase mb-2">Foto Ikan (opsional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileToBase64}
              className="w-full px-3 py-2 bg-white border border-sand-250 rounded-xl text-[11px] text-sand-900 file:mr-2 file:px-2.5 file:py-1 file:rounded-lg file:border-0 file:bg-sage-600 file:text-white file:text-[10px] file:font-semibold file:cursor-pointer cursor-pointer focus:outline-none focus:ring-2 focus:ring-sage-600"
            />
            {newFishGambar && (
              <img src={newFishGambar} alt="preview" className="w-10 h-10 rounded-lg object-cover mt-2 border border-sand-250" />
            )}
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-[11px] font-bold text-sand-800 uppercase mb-2">Threshold Alert (kg)</label>
              <input
                type="number"
                min="5"
                required
                value={newFishThreshold}
                onChange={(e) => setNewFishThreshold(parseInt(e.target.value) || 0)}
                className="w-full px-4.5 py-2.5 bg-white border border-sand-250 rounded-xl text-xs text-sand-950 focus:outline-none focus:ring-2 focus:ring-sage-600"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 bg-sage-800 text-white font-bold text-xs rounded-xl cursor-pointer hover:bg-sage-950 transition-colors"
            >
              Simpan
            </button>
            <button
              type="button"
              onClick={() => setIsAddingNew(false)}
              className="px-3 py-2.5 bg-sand-200 text-sand-800 font-bold text-xs rounded-xl cursor-pointer hover:bg-sand-300 transition-colors"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      {/* Grid List of Fish Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stocks.map((fish) => {
          const isLow = fish.stok < fish.threshold;
          const isSelected = activeFishId === fish.id;

          // Theme values
          const cardBorder = isLow ? 'border-red-200/80 bg-red-50/10' : 'border-sand-200 hover:border-sand-350';
          const indicatorBg = isLow ? 'bg-red-500' : 'bg-emerald-500';

          return (
            <div
              key={fish.id}
              className={`bg-white rounded-3xl border p-5 shadow-xs transition-all duration-300 hover:shadow-md flex flex-col justify-between ${cardBorder}`}
            >
              <div>
                {/* Card Title Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {fish.gambar ? (
                      <img
                        src={fish.gambar}
                        alt={fish.nama}
                        className="w-10 h-10 rounded-xl object-cover border border-sand-200"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-sand-100 rounded-xl font-bold text-xs flex items-center justify-center text-sand-800 uppercase border border-sand-200 select-none">
                        {fish.nama.substring(5, 7).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h4 className="font-extrabold text-sm text-sand-900">{fish.nama}</h4>
                      <span className="text-[10px] text-sand-705 block font-mono">ID: {fish.id}</span>
                    </div>
                  </div>
                  
                  {/* Status badge and dot */}
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wide border ${
                      isLow
                        ? 'text-red-700 bg-red-50/50 border-red-200'
                        : 'text-emerald-700 bg-emerald-50/40 border-emerald-250/35'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${indicatorBg} animate-pulse`} />
                    {isLow ? 'Stok Rendah' : 'Stok Aman'}
                  </span>
                </div>

                {/* Meter progress visualization */}
                <div className="mt-5 space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] text-sand-700 uppercase font-semibold">Tingkat Volume</span>
                    <span className="text-base font-black text-sand-950 font-display">
                      {fish.stok} <span className="text-xs font-semibold text-sand-700">kg</span>
                    </span>
                  </div>
                  <div className="w-full bg-sand-100 h-2 rounded-full overflow-hidden border border-sand-200">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isLow ? 'bg-red-500' : 'bg-sage-600'
                      }`}
                      style={{ width: `${Math.min(100, (fish.stok / 200) * 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[9px] text-sand-705">
                    <span>Limit Alaram: {fish.threshold} kg</span>
                    <span>Kapasitas Grosir: 200 kg</span>
                  </div>
                </div>

                {/* Sub-Metadata details block */}
                <div className="mt-4 pt-4 border-t border-sand-150/60 grid grid-cols-2 gap-4 text-xs font-semibold text-sand-800">
                  <div>
                    <span className="text-[9px] font-bold text-sand-700 uppercase block">Harga Per Kg</span>
                    <span className="font-extrabold text-sand-900">
                      Rp {fish.hargaPerKg.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-sand-700 uppercase block">Total Nilai Stok</span>
                    <span className="font-extrabold text-sage-800">
                      Rp {(fish.stok * fish.hargaPerKg).toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Inline Quick Action Panel */}
              <div className="mt-5 pt-3.5 border-t border-sand-100 flex flex-col gap-2 transition-all">
                {isSelected ? (
                  <div className="space-y-3 bg-sand-50 p-3 rounded-2xl border border-sand-200 animate-in zoom-in-95 duration-100">
                    
                    {/* Price adjustment */}
                    <div>
                      <span className="text-[10px] text-sand-750 font-bold block mb-1">Set Tarif Harga Baru:</span>
                      <div className="flex gap-1.5">
                        <input
                          type="number"
                          placeholder="Contoh: 85000"
                          value={editPriceVal}
                          onChange={(e) => setEditPriceVal(e.target.value)}
                          className="flex-1 bg-white border border-sand-250 rounded-lg text-xs px-2.5 py-1.5 focus:outline-none text-sand-900"
                        />
                        <button
                          onClick={() => {
                            const val = parseInt(editPriceVal);
                            if (val > 1000) {
                              onUpdatePrice(fish.id, val);
                              setEditPriceVal('');
                              setActiveFishId(null);
                            }
                          }}
                          className="px-2.5 py-1.5 bg-sage-600 hover:bg-sage-700 text-white font-extrabold rounded-lg text-[10px] cursor-pointer"
                        >
                          Terapkan
                        </button>
                      </div>
                    </div>
                                            
                    {/* Foto/gambar adjustment */}
                    <div>
                      <span className="text-[10px] text-sand-750 font-bold block mb-1">Ganti Foto Ikan:</span>
                      <div className="flex items-center gap-1.5">
                        {(editGambarVal || fish.gambar) && (
                          <img
                            src={editGambarVal || fish.gambar}
                            alt={fish.nama}
                            className="w-8 h-8 rounded-lg object-cover border border-sand-250 shrink-0"
                          />
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleEditFileToBase64}
                          className="flex-1 min-w-0 bg-white border border-sand-250 rounded-lg text-[10px] px-1.5 py-1.5 file:mr-1.5 file:px-1.5 file:py-1 file:rounded-md file:border-0 file:bg-sage-600 file:text-white file:text-[9px] file:font-semibold file:cursor-pointer cursor-pointer focus:outline-none"
                        />
                        <button
                          onClick={() => {
                            if (editGambarVal) {
                              onUpdateGambar(fish.id, editGambarVal);
                              setEditGambarVal('');
                            }
                          }}
                          disabled={!editGambarVal}
                          className="px-2 py-1.5 bg-sage-600 hover:bg-sage-700 disabled:bg-sand-300 disabled:cursor-not-allowed text-white font-extrabold rounded-lg text-[10px] cursor-pointer shrink-0"
                        >
                          Simpan
                        </button>
                      </div>
                    </div>

                    {/* Limit/threshold adjustment */}
                    <div>
                      <span className="text-[10px] text-sand-750 font-bold block mb-1">Set Limit Alarm (kg):</span>
                      <div className="flex gap-1.5">
                        <input
                          type="number"
                          placeholder="Limit pengingat"
                          value={editThresholdVal}
                          onChange={(e) => setEditThresholdVal(e.target.value)}
                          className="flex-1 bg-white border border-sand-250 rounded-lg text-xs px-2.5 py-1.5 focus:outline-none text-sand-900"
                        />
                        <button
                          onClick={() => {
                            const val = parseInt(editThresholdVal);
                            if (val > 0) {
                              onUpdateThreshold(fish.id, val);
                              setEditThresholdVal('');
                              setActiveFishId(null);
                            }
                          }}
                          className="px-2.5 py-1.5 bg-stone-700 hover:bg-stone-900 text-white font-extrabold rounded-lg text-[10px] cursor-pointer"
                        >
                          Simpan
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setActiveFishId(null);
                        setEditGambarVal('');
                      }}
                      className="w-full text-center text-[10px] text-sand-701 hover:underline block pt-1 cursor-pointer"
                    >
                      Tutup Pengaturan
                    </button>

                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    
                    {/* Restock action */}
                    <div className="flex gap-1">
                      <input
                        type="number"
                        placeholder="+kg"
                        value={restockVal}
                        onChange={(e) => setRestockVal(e.target.value)}
                        className="w-12 bg-sand-50 border border-sand-200 rounded-xl text-center text-xs py-1.5 focus:outline-none"
                      />
                      <button
                        onClick={() => {
                          const val = parseFloat(restockVal) || 20;
                          onRestock(fish.id, val);
                          setRestockVal('20');
                          alert(`Menambahkan ${val} kg stok segar baru untuk ${fish.nama}`);
                        }}
                        className="flex-1 bg-sage-600 hover:bg-sage-700 text-white font-black py-1.5 rounded-xl text-center cursor-pointer transition-colors"
                        title="Restok Cepat"
                      >
                        + Tambah
                      </button>
                    </div>

                    {/* Edit configuration triggers */}
                    <button
                      onClick={() => {
                        setActiveFishId(fish.id);
                        setEditPriceVal(fish.hargaPerKg.toString());
                        setEditThresholdVal(fish.threshold.toString());
                        setEditGambarVal('');
                      }}
                      className="border border-sand-300 hover:bg-sand-50 text-sand-800 font-bold py-1.5 rounded-xl cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Edit2 className="w-3.5 h-3.5 text-sand-700" />
                      <span>Atur Tarif</span>
                    </button>

                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
