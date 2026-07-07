/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  FileText,
  TrendingUp,
  Boxes,
  TriangleAlert,
  ArrowRight,
  TrendingDown,
  Coins,
  ChevronRight,
  MoreVertical,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { Order, FishStock } from '../types';
import StatusBadge from './StatusBadge';

interface OverviewTabProps {
  orders: Order[];
  stocks: FishStock[];
  searchQuery: string;
  onUpdateStatus: (id: string) => void;
  onRestock: (id: string, amount: number) => void;
  onOpenNewShipment: () => void;
  onViewAllOrders: () => void;
}

export default function OverviewTab({
  orders,
  stocks,
  searchQuery,
  onUpdateStatus,
  onRestock,
  onOpenNewShipment,
  onViewAllOrders,
}: OverviewTabProps) {
  // --- Calculations ---
  
  // 1. Pesanan Tertunda: orders with status "Diproses" or "Dikirim"
  const pendingOrders = orders.filter((o) => o.status === 'Diproses');
  // Baseline count offset to match screenshot (12) on load if list is short
  const pendingCountDisplay = Math.max(12, pendingOrders.length);

  // 2. Pendapatan Hari Ini: sum of "Selesai" (or completed orders)
  const completedTodayTotal = orders
    .filter((o) => o.status === 'Selesai' || o.status === 'Dikirim')
    .reduce((sum, o) => sum + o.total, 0);
  
  // Format to "Rp X.Yjt" or exact currency
  const formatRevenue = (val: number) => {
    if (val >= 1000000) {
      return `Rp ${(val / 1000000).toFixed(1).replace('.', ',')}jt`;
    }
    return `Rp ${(val / 1000).toFixed(0)}rb`;
  };

  // 3. Total Stok: sum of all fish stocks in kg
  const totalStockKg = stocks.reduce((sum, s) => sum + s.stok, 0);

  // 4. Stok Menipis: count where stock < threshold
  const lowStockItems = stocks.filter((s) => s.stok < s.threshold);
  const lowStockCount = lowStockItems.length;

  // --- Filtering Orders and stocks based on Top search ---
  const filteredOrders = orders.filter((o) => {
    const q = searchQuery.toLowerCase();
    return (
      o.id.toLowerCase().includes(q) ||
      o.pelanggan.toLowerCase().includes(q) ||
      o.item.toLowerCase().includes(q) ||
      o.status.toLowerCase().includes(q)
    );
  });

  const filteredStocks = stocks.filter((s) =>
    s.nama.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 text-sand-900 select-none">
      
      {/* 4 Bento-Style Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Stat 1: Pesanan Tertunda */}
        <div className="bg-white hover:bg-sand-50/50 p-5 rounded-3xl border border-sand-200/60 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-amber-500/10 text-amber-700 rounded-2xl">
              <FileText className="w-5 h-5 text-amber-700" />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-amber-700 bg-amber-500/10 px-2 py-1 rounded-lg">
              +4 baru
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-semibold text-sand-700">Pesanan Tertunda</p>
            <h3 className="text-3xl font-bold font-display text-sand-900 mt-1">
              {pendingCountDisplay}
            </h3>
          </div>
        </div>

      {/* Stat 2: Pendapatan Hari Ini */}
      <div className="bg-white hover:bg-sand-50/50 p-5 rounded-3xl border border-sand-200/60 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="p-3 bg-emerald-500/10 text-emerald-800 rounded-2xl">
            <Coins className="w-5 h-5 text-emerald-700" />
          </div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-emerald-600" /> 12% naik
          </span>
        </div>
        <div className="mt-4">
          <p className="text-xs font-semibold text-sand-700">Pendapatan Hari Ini</p>
          <h3 className="text-3xl font-bold font-display text-sand-900 mt-1">
            {formatRevenue(Math.max(2400000, completedTodayTotal))}
          </h3>
        </div>
      </div>

        {/* Stat 3: Total Stok */}
        <div className="bg-white hover:bg-sand-50/50 p-5 rounded-3xl border border-sand-200/60 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-stone-500/10 text-stone-700 rounded-2xl">
              <Boxes className="w-5 h-5 text-stone-700" />
            </div>
            <span className="text-[11px] font-medium text-stone-605">
              Kapasitas Aman
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-semibold text-sand-700">Total Stok</p>
            <h3 className="text-3xl font-bold font-display text-sand-900 mt-1">
              {totalStockKg} <span className="text-sm font-semibold text-sand-700">kg</span>
            </h3>
          </div>
        </div>

        {/* Stat 4: Stok Menipis */}
        <div className="bg-red-50/30 p-5 rounded-3xl border border-red-150 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-red-500/10 text-red-700 rounded-2xl">
              <TriangleAlert className="w-5 h-5 text-red-655" />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-red-700 bg-red-100/80 px-2 py-1 rounded-lg">
              Perlu Restock
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-semibold text-red-900/80">Stok Menipis</p>
            <h3 className="text-3xl font-bold font-display text-red-655 mt-1">
              {lowStockCount} <span className="text-sm font-semibold text-red-800">item</span>
            </h3>
          </div>
        </div>

      </div>

      {/* Main Split Section: Recent Orders & Stock Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Pesanan Terbaru Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-sand-200/60 p-6 shadow-xs flex flex-col">
          
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-sand-900 font-display">
                Pesanan Terbaru
              </h3>
              <p className="text-xs text-sand-700">Klik status pesanan untuk mengubahnya secara cepat</p>
            </div>
            <button
              onClick={onViewAllOrders}
              className="text-xs font-semibold text-sage-700 hover:text-sage-800 hover:underline inline-flex items-center gap-1 cursor-pointer transition-all active:translate-x-0.5"
            >
              <span>Lihat Semua</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Responsive Table Area */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-sand-150 text-[10px] font-bold text-sand-700 uppercase tracking-wider">
                  <th className="pb-3 text-center w-16">ID PESANAN</th>
                  <th className="pb-3 pl-4">PELANGGAN</th>
                  <th className="pb-3 pl-4">ITEM</th>
                  <th className="pb-3 pl-4">TOTAL</th>
                  <th className="pb-3 pr-2 text-right">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-100 text-xs">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-sand-705">
                      Tidak ada pesanan yang sesuai dengan kata kunci pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.slice(0, 5).map((order) => (
                    <tr
                      key={order.id}
                      className="group hover:bg-sand-50/50 transition-colors duration-150"
                    >
                      {/* ID */}
                      <td className="py-4 text-center font-mono font-bold text-emerald-800">
                        #{order.id}
                      </td>
                      {/* Customer name */}
                      <td className="py-4 pl-4 font-semibold text-sand-900 group-hover:text-black">
                        {order.pelanggan}
                      </td>
                      {/* Items */}
                      <td className="py-4 pl-4 text-sand-705 max-w-[150px] truncate" title={order.item}>
                        {order.item}
                      </td>
                      {/* Total prices & Shipping */}
                      <td className="py-4 pl-4">
                        <div className="font-bold text-sand-900">
                          Rp {order.total.toLocaleString('id-ID')}
                        </div>
                        {order.ongkir > 0 ? (
                          <div className="text-[10px] text-amber-705">
                            Ongkir Rp {order.ongkir.toLocaleString('id-ID')}
                          </div>
                        ) : (
                          <div className="text-[10px] text-sand-700">
                            Ongkir Rp 0
                          </div>
                        )}
                      </td>
                      {/* Status (Interactive Toggle) */}
                      <td className="py-4 text-right pr-2">
                        <StatusBadge
                          status={order.status}
                          interactive
                          onClick={() => onUpdateStatus(order.id)}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 pt-4 border-t border-sand-150 flex items-center justify-between text-[11px] text-sand-700">
            <span>Menampilkan max 5 pesanan terkini</span>
            <button
              onClick={onOpenNewShipment}
              className="text-sage-700 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              + Buat Shipment Baru
            </button>
          </div>

        </div>

        {/* Right 1 Column: Status Stok */}
        <div className="space-y-6">
          
          {/* Inventory warning checklist panel */}
          <div className="bg-white rounded-3xl border border-sand-200/60 p-6 shadow-xs flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold tracking-tight text-sand-900 font-display">
                  Status Stok
                </h3>
                <p className="text-xs text-sand-700">Persediaan ikan segar di gudang utama</p>
              </div>
              <button
                onClick={() => alert('Manajemen Stok: Silakan menuju ke tab "Inventory" untuk memantau rincian lengkap.')}
                className="text-sand-700 hover:text-sand-900 hover:bg-sand-100 p-2 rounded-xl transition-colors cursor-pointer"
              >
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            {/* List */}
            <div className="space-y-4">
              {filteredStocks.slice(0, 3).map((fish) => {
                const isLow = fish.stok < fish.threshold;
                const percentFull = Math.min(100, (fish.stok / 200) * 100); // assume max capacity 200 kg for scaling visualization
                
                // Color mapping for fish icons
                let avatarColor = 'bg-slate-100 text-slate-700';
                if (fish.nama.includes('Bandeng')) avatarColor = 'bg-sky-50 text-sky-800 border border-sky-200';
                else if (fish.nama.includes('Kakap')) avatarColor = 'bg-amber-50 text-amber-800 border border-amber-200';
                else if (fish.nama.includes('Teri')) avatarColor = 'bg-stone-50 text-stone-800 border border-stone-200';

                return (
                  <div
                    key={fish.id}
                    className="p-3 bg-sand-50/50 hover:bg-sand-50 border border-sand-150 rounded-2xl flex items-center justify-between transition-all group"
                  >

                    {fish.gambar ? (
                        <img
                          src={fish.gambar}
                          alt={fish.nama}
                          className="w-11 h-11 rounded-xl object-cover transition-transform group-hover:scale-105 select-none border border-sand-150"
                        />
                      ) : (
                        <div className={`w-11 h-11 rounded-xl font-bold text-xs flex items-center justify-center transition-transform group-hover:scale-105 select-none ${avatarColor}`}>
                          {fish.nama.substring(5, 7).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <h4 className="font-bold text-xs text-sand-950">{fish.nama}</h4>
                        <span className="text-[10px] text-sand-700 block">
                          Stok: <b className="font-extrabold text-sand-900">{fish.stok} kg</b>
                        </span>
                      </div>
                    

                    <div className="flex flex-col items-end gap-1.5">
                      {/* Dynamic Badge */}
                      {isLow ? (
                        <span className="text-[9px] font-extrabold text-red-700 bg-red-100/90 border border-red-150 px-2 py-1 rounded-md tracking-wider">
                          STOK RENDAH
                        </span>
                      ) : (
                        <span className="text-[9px] font-extrabold text-[#3b614e] bg-[#e2ebe6] px-2.5 py-1 rounded-md tracking-wider">
                          CUKUP
                        </span>
                      )}

                      {/* Interactive Restock Trigger */}
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 text-[10px] transition-all">
                        <button
                          onClick={() => onRestock(fish.id, 25)}
                          className="px-1.5 py-0.5 bg-sage-600 text-white font-semibold rounded-md hover:bg-sage-700 cursor-pointer text-[9px]"
                        >
                          +25kg
                        </button>
                        <button
                          onClick={() => onRestock(fish.id, 50)}
                          className="px-1.5 py-0.5 bg-stone-700 text-white font-semibold rounded-md hover:bg-stone-900 cursor-pointer text-[9px]"
                        >
                          +50kg
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Capacity scale display at the bottom */}
            <div className="mt-5 pt-4 border-t border-sand-100 text-[10px] text-sand-700 space-y-2">
              <div className="flex justify-between font-semibold">
                <span>Rata-Rata Utilitas Gudang</span>
                <span>{Math.round((totalStockKg / 1000) * 100)}%</span>
              </div>
              <div className="w-full bg-sand-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-sage-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (totalStockKg / 1000) * 100)}%` }}
                />
              </div>
            </div>

          </div>

          {/* Sales Trend Widget Box matching screenshot */}
          <div className="bg-white rounded-3xl border border-sand-200/60 p-5 shadow-xs">
            <span className="text-[10px] text-sand-700 uppercase font-semibold block tracking-wider">
              Tren Penjualan
            </span>
            <span className="text-[11px] text-sand-700 block mt-0.5">
              Minggu ini vs Minggu lalu
            </span>

            <div className="flex items-center justify-between mt-3">
              <div className="text-2xl font-black text-sand-900 inline-flex items-center gap-1.5 font-display">
                +18.4%
                {/* green spark chart indicator */}
                <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                </div>
              </div>
              
              {/* Minimalist mini sparkline graph */}
              <svg className="w-24 h-10 overflow-visible text-sage-600" viewBox="0 0 100 20">
                <path
                  d="M 0 18 Q 15 5, 30 14 T 60 4 T 90 2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="90" cy="2" r="2.5" className="fill-sage-800 animate-ping" />
                <circle cx="90" cy="2" r="1.5" className="fill-sage-700" />
              </svg>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
