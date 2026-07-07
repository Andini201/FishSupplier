/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Search,
  SlidersHorizontal,
  Trash2,
  FileSpreadsheet,
  Eye,
  CheckCircle2,
  ChevronDown,
  Coins,
  ArrowUpDown,
  Filter,
} from 'lucide-react';
import { Order, OrderStatus } from '../types';
import StatusBadge from './StatusBadge';

interface OrdersTabProps {
  orders: Order[];
  searchQuery: string;
  onUpdateStatus: (id: string, customStatus?: OrderStatus) => void;
  onDeleteOrder: (id: string) => void;
}

export default function OrdersTab({
  orders,
  searchQuery,
  onUpdateStatus,
  onDeleteOrder,
}: OrdersTabProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'id' | 'pelanggan' | 'total'>('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Multi select utilities
  const handleToggleSelectAll = () => {
    if (selectedOrderIds.length === filteredOrders.length) {
      setSelectedOrderIds([]);
    } else {
      setSelectedOrderIds(filteredOrders.map((o) => o.id));
    }
  };

  const handleToggleSelectOne = (id: string) => {
    if (selectedOrderIds.includes(id)) {
      setSelectedOrderIds(selectedOrderIds.filter((item) => item !== id));
    } else {
      setSelectedOrderIds([...selectedOrderIds, id]);
    }
  };

  // Sort orders helper
  const handleSort = (field: 'id' | 'pelanggan' | 'total') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  // Filter & Search
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.pelanggan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.item.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Apply sorting
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    let compA: string | number = a[sortBy];
    let compB: string | number = b[sortBy];

    if (sortBy === 'total') {
      compA = a.total + a.ongkir;
      compB = b.total + b.ongkir;
    }

    if (compA < compB) return sortOrder === 'asc' ? -1 : 1;
    if (compA > compB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  // Compute stats of checked invoices
  const totalInvoicedValue = orders
    .filter((o) => selectedOrderIds.includes(o.id))
    .reduce((sum, o) => sum + (o.total + o.ongkir), 0);

  return (
    <div className="space-y-6 text-sand-900 select-none animate-in fade-in duration-200">
      
      {/* Top filter pill and utilities layout */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-sand-200/60 shadow-xs">
        
        {/* Status filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold uppercase text-sand-700 mr-2 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-sage-600" /> Filter Status:
          </span>
          {(['All', 'Diproses', 'Dikirim', 'Selesai'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                statusFilter === filter
                  ? 'bg-sage-600 text-white shadow-xs'
                  : 'bg-sand-100 text-sand-700 hover:text-sand-900 hover:bg-sand-200/50'
              }`}
            >
              {filter === 'All' ? 'Semua Pesanan' : filter}
              <span className="ml-1.5 px-1.5 py-0.5 bg-black/10 text-[10px] rounded-md font-mono">
                {filter === 'All'
                  ? orders.length
                  : orders.filter((o) => o.status === filter).length}
              </span>
            </button>
          ))}
        </div>

        {/* Selected row analytics */}
        {selectedOrderIds.length > 0 && (
          <div className="flex items-center gap-3.5 px-4.5 py-2 bg-sage-53 bg-emerald-50 border border-emerald-150 rounded-2xl animate-pulse">
            <div>
              <span className="text-[10px] text-emerald-800 font-bold block leading-tight">
                {selectedOrderIds.length} Terpilih
              </span>
              <span className="font-extrabold text-sm text-emerald-990 leading-tight">
                Rp {totalInvoicedValue.toLocaleString('id-ID')}
              </span>
            </div>
            <button
              onClick={() => {
                alert(`Mencetak ${selectedOrderIds.length} Surat Jalan & Invoice senilai Rp ${totalInvoicedValue.toLocaleString('id-ID')}`);
                setSelectedOrderIds([]);
              }}
              className="text-xs bg-emerald-700 hover:bg-emerald-900 text-white font-bold px-3 py-2 rounded-xl transition-colors shrink-0 cursor-pointer"
            >
              Cetak Invoice
            </button>
          </div>
        )}

      </div>

      {/* Main Table Panel */}
      <div className="bg-white rounded-3xl border border-sand-200/60 shadow-xs p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-sand-950 font-display">
              Daftar Riwayat Shipments
            </h3>
            <p className="text-xs text-sand-700">
              Menampilkan {sortedOrders.length} dari total {orders.length} transaksi di database portal
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const csvContent =
                  'data:text/csv;charset=utf-8,ID,Pelanggan,Item,Total,Status,Tanggal\n' +
                  orders
                    .map(
                      (o) =>
                        `#${o.id},"${o.pelanggan}","${o.item}",${o.total},"${o.status}","${o.tanggal}"`
                    )
                    .join('\n');
                const encodedUri = encodeURI(csvContent);
                const link = document.createElement('a');
                link.setAttribute('href', encodedUri);
                link.setAttribute('download', `Fish_Supplier_Orders_${new Date().toISOString().split('T')[0]}.csv`);
                document.body.appendChild(link);
                link.click();
              }}
              className="px-3.5 py-2.5 bg-sand-100 hover:bg-sand-200 text-sand-800 font-bold text-xs rounded-xl transition-all inline-flex items-center gap-1.5 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Ekspor CSV</span>
            </button>
          </div>
        </div>

        {/* Big Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-sand-150 text-[10px] uppercase font-bold text-sand-700 tracking-wider">
                <th className="pb-3 text-center w-12">
                  <input
                    type="checkbox"
                    checked={
                      selectedOrderIds.length === filteredOrders.length &&
                      filteredOrders.length > 0
                    }
                    onChange={handleToggleSelectAll}
                    className="rounded text-sage-600 focus:ring-sage-600 cursor-pointer"
                  />
                </th>
                <th className="pb-3 pl-2 max-w-24">
                  <button
                    onClick={() => handleSort('id')}
                    className="inline-flex items-center gap-1 hover:text-sand-900 cursor-pointer uppercase font-bold text-left text-[10px]"
                  >
                    ID PESANAN
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="pb-3 pl-4">
                  <button
                    onClick={() => handleSort('pelanggan')}
                    className="inline-flex items-center gap-1 hover:text-sand-900 cursor-pointer uppercase font-bold text-left text-[10px]"
                  >
                    PELANGGAN
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="pb-3 pl-4">ITEM DETAIL</th>
                <th className="pb-3 pl-4">TANGGAL</th>
                <th className="pb-3 pl-4">
                  <button
                    onClick={() => handleSort('total')}
                    className="inline-flex items-center gap-1 hover:text-sand-900 cursor-pointer uppercase font-bold text-left text-[10px]"
                  >
                    TOTAL NOMINAL
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="pb-3 pr-4 text-center">UBAH STATUS</th>
                <th className="pb-3 pr-2 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-100 text-xs">
              {sortedOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center text-sand-705">
                    Belum ada riwayat pesanan yang cocok atau tersimpan di database.
                  </td>
                </tr>
              ) : (
                sortedOrders.map((order) => (
                  <tr
                    key={order.id}
                    className={`group hover:bg-sand-50/40 transition-colors duration-150 ${
                      selectedOrderIds.includes(order.id) ? 'bg-sage-50/15' : ''
                    }`}
                  >
                    {/* Toggle Selector */}
                    <td className="py-4 text-center">
                      <input
                        type="checkbox"
                        checked={selectedOrderIds.includes(order.id)}
                        onChange={() => handleToggleSelectOne(order.id)}
                        className="rounded text-sage-600 focus:ring-sage-600 cursor-pointer"
                      />
                    </td>
                    
                    {/* ID */}
                    <td className="py-4 pl-2 font-mono font-bold text-emerald-800">
                      #{order.id}
                    </td>

                    {/* Pelanggan */}
                    <td className="py-4 pl-4 font-semibold text-sand-950">
                      {order.pelanggan}
                    </td>

                    {/* Item */}
                    <td className="py-4 pl-4 text-sand-705">
                      {order.item}
                    </td>

                    {/* Tanggal */}
                    <td className="py-4 pl-4 text-sand-700 font-medium">
                      {order.tanggal}
                    </td>

                    {/* Cost breakdown */}
                    <td className="py-4 pl-4">
                      <div className="font-bold text-sand-950">
                        Rp {(order.total + order.ongkir).toLocaleString('id-ID')}
                      </div>
                      {order.ongkir > 0 && (
                        <div className="text-[10px] text-amber-705">
                          Termasuk Ongkir Rp {order.ongkir.toLocaleString('id-ID')}
                        </div>
                      )}
                    </td>

                    {/* Status dropdown cycle */}
                    <td className="py-4 text-center">
                      <div className="inline-block relative">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            onUpdateStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="pl-3 pr-8 py-1.5 text-xs font-bold border border-sand-200 bg-sand-50 hover:bg-sand-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage-600 text-sand-900 cursor-pointer appearance-none transition-all"
                        >
                          <option value="Diproses" className="text-amber-750 font-bold">Diproses</option>
                          <option value="Dikirim" className="text-emerald-750 font-bold">Dikirim</option>
                          <option value="Selesai" className="text-indigo-750 font-bold">Selesai</option>
                        </select>
                        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-sand-700 pointer-events-none" />
                      </div>
                    </td>

                    {/* Actions: delete */}
                    <td className="py-4 text-right pr-2">
                      <div className="flex justify-end gap-1 px-1">
                        <button
                          onClick={() => {
                            if (confirm(`Konfirmasi hapus pesanan #${order.id} dari ${order.pelanggan}?`)) {
                              onDeleteOrder(order.id);
                            }
                          }}
                          className="p-2 text-sand-700 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Hapus Pesanan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer controls */}
        <div className="mt-5 pt-4 border-t border-sand-150 flex flex-col sm:flex-row justify-between items-center text-[11px] text-sand-700 gap-3">
          <span>Menampilkan {sortedOrders.length} baris riwayat data portal</span>
          <div className="flex gap-2 text-xs font-semibold text-sand-800">
            <span>Metode Update:</span>
            <span className="text-sage-700">Otomatis / Instant</span>
          </div>
        </div>

      </div>

    </div>
  );
}
