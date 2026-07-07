/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import OverviewTab from './components/OverviewTab';
import OrdersTab from './components/OrdersTab';
import InventoryTab from './components/InventoryTab';
import ReportsTab from './components/ReportsTab';
import NewShipmentModal from './components/NewShipmentModal';
import LoginScreen from './components/LoginScreen';
import { INITIAL_STOCKS } from './mockData';
import { Order, FishStock, ActiveTab, OrderStatus } from './types';
import {
  createPesanan,
  deletePesananById,
  subscribePesanan,
  updateStatusPesanan,
  PesananWithId,
} from './lib/pesananService';
import {
  addStok,
  incrementStok,
  seedStokIfEmpty,
  subscribeStok,
  updateStokField,
} from './lib/stokService';

function pesananToOrder(p: PesananWithId): Order {
  const itemSummary = p.items
    .map((i) => (i.kg ? `${i.nama} (${i.kg}kg)` : `${i.nama} x${i.qty}`))
    .join(' & ');

  return {
    id: p.id,
    pelanggan: p.nama_pemesan || p.alamat_pengiriman || '—',
    item: itemSummary || '—',
    total: p.total_harga,
    ongkir: p.ongkir || 0,
    status: p.status_pesanan,
    tanggal: p.tanggal_pengiriman || new Date().toISOString().slice(0, 10),
  };
}

export default function App() {
  // --- Auth States ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState<'admin' | 'kasir' | null>(null);

  // --- Persistent Local States ---
  const [orders, setOrders] = useState<Order[]>([]);
  const [stocks, setStocks] = useState<FishStock[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [isNewShipmentOpen, setIsNewShipmentOpen] = useState(false);

  // Load Auth Session, Firestore real-time (stok & pesanan)
  useEffect(() => {
    const savedUser = localStorage.getItem('cashier_session');
    const savedRole = localStorage.getItem('user_role');
    if (savedUser && savedRole) {
      if (savedRole === 'kasir') {
        window.location.href = '/kasir.html';
        return;
      }
      setIsLoggedIn(true);
      setRole(savedRole as 'admin' | 'kasir');
    }

    // Migrasi data awal (sekali saja, kalau collection `stok` masih kosong)
    seedStokIfEmpty(INITIAL_STOCKS).catch((err) =>
      console.error('Gagal seed data stok awal:', err)
    );

    // Dengarkan stok secara real-time dari Firestore
    const unsubscribeStok = subscribeStok((list) => {
      setStocks(list);
    });

    const unsubscribePesanan = subscribePesanan((list) => {
      setOrders(list.map(pesananToOrder));
    });

    return () => {
      unsubscribeStok();
      unsubscribePesanan();
    };
  }, []);

  // --- Handle Login Multi-Role ---
  const handleLoginSuccess = (username: string, userRole: 'admin' | 'kasir') => {
    localStorage.setItem('cashier_session', username);
    localStorage.setItem('user_role', userRole);

    if (userRole === 'kasir') {
      window.location.href = '/kasir.html';
    } else {
      setIsLoggedIn(true);
      setRole('admin');
      setActiveTab('overview');
    }
  };

  const handleLogout = () => {
    if (confirm('Apakah Anda yakin ingin keluar dari sistem?')) {
      localStorage.removeItem('cashier_session');
      localStorage.removeItem('user_role');

      setIsLoggedIn(false);
      setRole(null);
      setActiveTab('overview');

      window.location.reload();
    }
  };

  // --- Business Logic Operations ---
  const handleAddOrder = async (newOrder: Order) => {
    const match = newOrder.item.match(/(.*?)\s*\((\d+)\s*kg\)/);

    if (match) {
      const fishNameSegment = match[1].trim();
      const weightKgs = parseFloat(match[2]);

      const fishObj = stocks.find(
        (sku) =>
          sku.nama.toLowerCase().includes(fishNameSegment.toLowerCase()) ||
          fishNameSegment.toLowerCase().includes(sku.nama.toLowerCase().replace('ikan ', ''))
      );

      if (fishObj) {
        try {
          await incrementStok(fishObj.id, -weightKgs);
          if (fishObj.stok < weightKgs) {
            alert(`Perhatian: Stok ${fishObj.nama} saat ini (${fishObj.stok} kg) kurang dari pesanan (${weightKgs} kg). Stok akan menjadi minus, segera restock.`);
          } else {
            alert(`Stok ${fishObj.nama} berhasil dipotong ${weightKgs} kg secara otomatis.`);
          }
        } catch (error) {
          console.error('Gagal memotong stok otomatis:', error);
        }
      }
    }

    try {
      await createPesanan({
        source: 'admin',
        nama_pemesan: newOrder.pelanggan,
        alamat_pengiriman: '',
        tanggal_pengiriman: newOrder.tanggal,
        metode_pembayaran: '',
        total_harga: newOrder.total,
        ongkir: newOrder.ongkir,
        status_pesanan: newOrder.status,
        items: [{ nama: newOrder.item, qty: 1 }],
      });
    } catch (error) {
      console.error('Gagal menyimpan pesanan:', error);
    }
  };

  const handleUpdateStatus = async (id: string, customStatus?: OrderStatus) => {
    const current = orders.find((o) => o.id === id);
    if (!current) return;

    let nextStatus: OrderStatus = customStatus ?? 'Diproses';
    if (!customStatus) {
      if (current.status === 'Diproses') nextStatus = 'Dikirim';
      else if (current.status === 'Dikirim') nextStatus = 'Selesai';
      else nextStatus = 'Diproses';
    }

    try {
      await updateStatusPesanan(id, nextStatus);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteOrder = async (id: string) => {
    try {
      await deletePesananById(id);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRestock = async (fishId: string, amount: number) => {
    try {
      await incrementStok(fishId, amount);
    } catch (error) {
      console.error('Gagal restock:', error);
    }
  };

  const handleUpdateThreshold = async (fishId: string, threshold: number) => {
    try {
      await updateStokField(fishId, { threshold });
    } catch (error) {
      console.error('Gagal update threshold:', error);
    }
  };

  const handleUpdatePrice = async (fishId: string, price: number) => {
    try {
      await updateStokField(fishId, { hargaPerKg: price });
    } catch (error) {
      console.error('Gagal update harga:', error);
    }
  };

  const handleUpdateGambar = async (fishId: string, gambar: string) => {
    try {
      await updateStokField(fishId, { gambar });
    } catch (error) {
      console.error('Gagal update gambar:', error);
    }
  };

  const handleAddNewFish = async (newSku: Omit<FishStock, 'id'>) => {
    try {
      await addStok(newSku);
    } catch (error) {
      console.error('Gagal menambah ikan baru:', error);
    }
  };

  // --- RENDER ROUTER CONTROLLER ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-sand-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden">
          <LoginScreen onLoginSuccess={handleLoginSuccess} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-[#faf8f4] text-sand-900 font-sans min-h-screen selection:bg-sage-600/20 selection:text-sage-900">

      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSearchQuery('');
        }}
        onOpenNewShipment={() => setIsNewShipmentOpen(true)}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          currentTab={activeTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
        />

        <main className="flex-1 p-6 overflow-y-auto max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <OverviewTab
              orders={orders}
              stocks={stocks}
              searchQuery={searchQuery}
              onUpdateStatus={handleUpdateStatus}
              onRestock={handleRestock}
              onOpenNewShipment={() => setIsNewShipmentOpen(true)}
              onViewAllOrders={() => setActiveTab('orders')}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersTab
              orders={orders}
              searchQuery={searchQuery}
              onUpdateStatus={handleUpdateStatus}
              onDeleteOrder={handleDeleteOrder}
            />
          )}

          {activeTab === 'inventory' && (
            <InventoryTab
              stocks={stocks}
              onRestock={handleRestock}
              onUpdateThreshold={handleUpdateThreshold}
              onUpdatePrice={handleUpdatePrice}
              onUpdateGambar={handleUpdateGambar}
              onAddNewFish={handleAddNewFish}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsTab orders={orders} stocks={stocks} />
          )}

          <footer className="mt-14 pt-6 border-t border-sand-200 text-center text-[11px] text-sand-700/85">
            <p>© 2026 Supplier Admin. Dibuat dengan cinta untuk ekosistem laut berkelanjutan.</p>
          </footer>
        </main>
      </div>

      <NewShipmentModal
        isOpen={isNewShipmentOpen}
        onClose={() => setIsNewShipmentOpen(false)}
        onAddOrder={handleAddOrder}
        stocks={stocks}
      />

    </div>
  );
}
