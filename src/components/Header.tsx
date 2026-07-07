/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Bell, Settings, Calendar, Menu, Info } from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  currentTab: ActiveTab;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
}

export default function Header({
  currentTab,
  searchQuery,
  setSearchQuery,
  selectedDate,
  setSelectedDate,
}: HeaderProps) {
  const [showNotification, setShowNotification] = useState(false);

  // Helper to format tab name for header display
  const getTabTitle = () => {
    switch (currentTab) {
      case 'overview':
        return 'Fish Supplier Admin';
      case 'orders':
        return 'Kelola Semua Pesanan';
      case 'inventory':
        return 'Data Inventori & Stok';
      case 'reports':
        return 'Laporan Operasional & Tren';
    }
  };

  const getTabSubtitle = () => {
    switch (currentTab) {
      case 'overview':
        return 'Pantau operasional Fish Supplier Anda hari ini.';
      case 'orders':
        return 'Pantau status, edit pengiriman, dan kelola invoice pelanggan.';
      case 'inventory':
        return 'Restock otomatis, kelola batas minimum, dan perbarui harga jual ikan.';
      case 'reports':
        return 'Analisis performa penjualan, volume distribusi, dan proyeksi keuangan.';
    }
  };

  return (
    <header className="border-b border-sand-200/60 bg-[#faf8f4]/95 backdrop-blur-xs py-5 px-6 sticky top-0 z-30 select-none">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Left Side: Brand & Quick Greeting */}
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage-600">
            {getTabTitle()}
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-sand-900 font-display mt-0.5">
            Halo, Admin!
          </h2>
          <p className="text-xs text-sand-700 mt-1">{getTabSubtitle()}</p>
        </div>

        {/* Right Side: Search, Controls & User Metadata */}
        <div className="flex flex-wrap items-center gap-4">
          
          {/* Real-time Search Box */}
          <div className="relative min-w-[200px] md:min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sand-700" />
            <input
              type="text"
              placeholder="Cari data..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-sand-100 border border-sand-200 rounded-2xl text-xs text-sand-900 placeholder-sand-700 focus:outline-none focus:ring-2 focus:ring-sage-600 focus:bg-white transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-white bg-sand-700 hover:bg-sand-900 px-1.5 py-0.5 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Operations: Notify & Configs */}
          <div className="flex items-center gap-2">
            
            {/* Notifications and indicator */}
            <div className="relative">
              <button
                onClick={() => setShowNotification(!showNotification)}
                className="p-2.5 text-sand-800 hover:text-sand-900 hover:bg-sand-200/50 rounded-xl transition-colors relative cursor-pointer"
              >
                <Bell className="w-4.5 h-4.5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white ring-1 ring-red-300" />
              </button>

              {/* Simple notification dropdown card */}
              {showNotification && (
                <div className="absolute right-0 mt-2.5 w-64 bg-white border border-sand-200 rounded-2xl shadow-xl p-4 z-40 text-xs text-sand-950 animate-in fade-in slide-in-from-top-3">
                  <div className="flex justify-between items-center pb-2 border-b border-sand-150 mb-2">
                    <span className="font-semibold text-sand-800">Notifikasi Masuk</span>
                    <span className="text-[10px] text-sage-700 bg-sage-50 px-1.5 py-0.5 rounded-md">3 Terkini</span>
                  </div>
                  <div className="space-y-2.5 divide-y divide-sand-100 max-h-48 overflow-y-auto">
                    <div className="pt-1.5 block">
                      <span className="font-medium text-emerald-800 block">Stok Ikan Kakap Menipis!</span>
                      <span className="text-[10px] text-sand-700">Tersisa 24 kg di gudang. Segera restock.</span>
                    </div>
                    <div className="pt-1.5 block">
                      <span className="font-medium text-sand-950 block">Status #TF-9018 Diubah</span>
                      <span className="text-[10px] text-sand-700">Warung Ikan Bakar 88 ke status `Dikirim`</span>
                    </div>
                    <div className="pt-1.5 block">
                      <span className="font-medium text-sage-805 block">Pesanan Baru Masuk!</span>
                      <span className="text-[10px] text-sand-700">Hotel Grand Preanger telah mendaftar</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Settings */}
            <button
              onClick={() => alert('Fitur Pengaturan Server & Sinkronisasi API sedang aktif di latar belakang.')}
              className="p-2.5 text-sand-800 hover:text-sand-900 hover:bg-sand-200/50 rounded-xl transition-colors cursor-pointer"
            >
              <Settings className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* User Profile Info Badge */}
          <div className="flex items-center gap-2.5 pl-3 border-l border-sand-300/60">
            <div className="w-10 h-10 rounded-full bg-sand-900 border-2 border-sage-600/20 flex items-center justify-center text-[#f8f5ee] font-extrabold text-sm shadow-inner cursor-pointer hover:border-sage-600 transition-colors">
              AD
            </div>
            <div className="text-left hidden sm:block">
              <h4 className="font-bold text-xs text-sand-900 leading-tight">Admin</h4>
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#5c5443]/80 block">
                ADMINISTRATOR
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Date Pick Widget Strip */}
      <div className="mt-4 flex flex-wrap md:flex-row md:items-center justify-end gap-3 text-xs">
        <div className="flex items-center gap-2.5 bg-sand-100 hover:bg-sand-200/40 border border-sand-200 px-3.5 py-2 rounded-xl transition-all shadow-sm">
          <Calendar className="w-4 h-4 text-sage-605" />
          
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent focus:outline-none font-medium text-sand-900 cursor-pointer text-xs"
          />
          
          <span className="text-sand-700 border-l border-sand-300/60 pl-2 text-[11px]">
            {selectedDate === '2025-10-24' ? 'Senin, 24 Oktober 2025' : 'Hari Operasional'}
          </span>
        </div>
      </div>

    </header>
  );
}
