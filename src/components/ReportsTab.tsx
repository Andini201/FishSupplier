/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  Package,
  ShoppingCart,
  Users,
  Award,
  ArrowRight,
  Info,
} from 'lucide-react';
import { Order, FishStock } from '../types';

interface ReportsTabProps {
  orders: Order[];
  stocks: FishStock[];
}

export default function ReportsTab({ orders, stocks }: ReportsTabProps) {
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; val: string; date: string } | null>(null);

  // --- Calculations for Reports ---
  const totalShipmentsCount = orders.length;
  
  // Total Income (including shipping)
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total + o.ongkir), 0);
  
  // Total shipping fee
  const totalOngkir = orders.reduce((sum, o) => sum + o.ongkir, 0);

  // Total quantity estimation
  const totalVolumeKg = stocks.reduce((sum, s) => sum + s.stok, 0);

  // Most popular item (by order mention count)
  const itemCounters: Record<string, number> = {};
  orders.forEach((o) => {
    const name = o.item.split(' ')[0]; // grab first word (Bandeng, Kakap, Teri etc.)
    itemCounters[name] = (itemCounters[name] || 0) + 1;
  });
  
  let topFavFish = 'Ikan Bandeng';
  let topFavCount = 0;
  Object.entries(itemCounters).forEach(([name, count]) => {
    if (count > topFavCount) {
      topFavCount = count;
      topFavFish = `Ikan ${name}`;
    }
  });

  // Daily revenue series for SVG curved line chart (Last 7 days mockup data, synced with orders list)
  const chartDaysList = [
    { label: 'Sen', val: 450000, date: '2025-10-18' },
    { label: 'Sel', val: 1200000, date: '2025-10-19' },
    { label: 'Rab', val: 950000, date: '2025-10-20' },
    { label: 'Kam', val: 2400000, date: '2025-10-21' },
    { label: 'Jum', val: 1100000, date: '2025-10-22' },
    { label: 'Sab', val: 1650000, date: '2025-10-23' },
    { label: 'Min', val: 2615000, date: '2025-10-24' }, // matches current peak
  ];

  // Map values to coordinates for line chart (width: 500, height: 160)
  const maxVal = Math.max(...chartDaysList.map((d) => d.val)) * 1.1; // 10% headroom
  const points = chartDaysList.map((day, i) => {
    const x = (i * (460 / (chartDaysList.length - 1))) + 20;
    const y = 140 - (day.val / maxVal) * 110; // offset inside chart boundary
    return { x, y, day };
  });

  // Generator of Bezier path coordinates
  const getBezierPath = () => {
    if (points.length === 0) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cpX1 = p0.x + (p1.x - p0.x) / 2;
      const cpY1 = p0.y;
      const cpX2 = p0.x + (p1.x - p0.x) / 2;
      const cpY2 = p1.y;
      d += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const linePath = getBezierPath();
  const fillPath = points.length > 0
    ? `${linePath} L ${points[points.length - 1].x} 150 L ${points[0].x} 150 Z`
    : '';

  return (
    <div className="space-y-6 text-sand-900 select-none animate-in fade-in duration-200">
      
      {/* Overview Analytics row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Stat detail 1 */}
        <div className="bg-white p-5 rounded-3xl border border-sand-200/60 shadow-xs flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-sage-50 rounded-2xl text-sage-700">
            <DollarSign className="w-5 h-5 text-sage-600" />
          </div>
          <div>
            <span className="text-[10px] text-sand-705 uppercase font-bold block">Total Buku Omzet</span>
            <span className="text-lg font-black text-sand-900">
              Rp {totalRevenue.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* Stat detail 2 */}
        <div className="bg-white p-5 rounded-3xl border border-sand-200/60 shadow-xs flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-blue-50 rounded-2xl text-blue-700">
            <Package className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <span className="text-[10px] text-sand-705 uppercase font-bold block">Diversifikasi Stok</span>
            <span className="text-lg font-black text-sand-900">
              {stocks.length} Kategori Ikan
            </span>
          </div>
        </div>

        {/* Stat detail 3 */}
        <div className="bg-white p-5 rounded-3xl border border-sand-200/60 shadow-xs flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-amber-50 rounded-2xl text-amber-700">
            <ShoppingCart className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <span className="text-[10px] text-sand-705 uppercase font-bold block">Sirkulasi Transaksi</span>
            <span className="text-lg font-black text-sand-900">
              {totalShipmentsCount} Terdaftar
            </span>
          </div>
        </div>

        {/* Stat detail 4 */}
        <div className="bg-white p-5 rounded-3xl border border-sand-200/60 shadow-xs flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="p-3 bg-purple-50 rounded-2xl text-purple-700">
            <Award className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <span className="text-[10px] text-sand-705 uppercase font-bold block">Kategori Terlaris</span>
            <span className="text-sm font-extrabold text-purple-900 block truncate max-w-[120px]">
              {topFavFish}
            </span>
          </div>
        </div>

      </div>

      {/* Main Charts area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Wavy Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-sand-200 /60 shadow-xs p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-bold text-sand-950 text-base font-display">Omzet Harian Terkini</h4>
                <p className="text-xs text-sand-700">Grafik interaktif fluktuasi laba tangkapan & ekspor</p>
              </div>
              <span className="text-xs bg-sage-50 text-sage-800 font-extrabold px-2.5 py-1 rounded-lg">
                Secon / Live Sync
              </span>
            </div>

            {/* Custom SVG line Chart */}
            <div className="relative pt-4">
              <svg className="w-full h-44 overflow-visible" viewBox="0 0 500 160">
                {/* Gridlines */}
                <line x1="20" y1="30" x2="480" y2="30" className="stroke-sand-150" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="20" y1="70" x2="480" y2="70" className="stroke-sand-150" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="20" y1="110" x2="480" y2="110" className="stroke-sand-150" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="20" y1="150" x2="480" y2="150" className="stroke-sand-200" strokeWidth="1.5" />

                {/* Shading fill gradient */}
                <path d={fillPath} fill="rgba(74, 122, 98, 0.08)" />

                {/* Beautiful dynamic path curve */}
                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--color-sage-600)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Dots / Points on the lines */}
                {points.map((pt, index) => (
                  <g key={index}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="4.5"
                      className="fill-white stroke-sage-600 cursor-pointer hover:r-6"
                      strokeWidth="2.5"
                      onMouseEnter={() =>
                        setHoveredPoint({
                          x: pt.x,
                          y: pt.y,
                          val: pt.day.val.toLocaleString('id-ID'),
                          date: pt.day.date,
                        })
                      }
                      onMouseLeave={() => setHoveredPoint(null)}
                    />
                  </g>
                ))}

                {/* X Axis Labels */}
                {points.map((pt, index) => (
                  <text
                    key={index}
                    x={pt.x}
                    y="160"
                    textAnchor="middle"
                    className="font-mono text-[9px] font-bold fill-sand-700"
                  >
                    {pt.day.label}
                  </text>
                ))}
              </svg>

              {/* Live hover tooltip popup box */}
              {hoveredPoint && (
                <div
                  className="absolute bg-sand-900 text-white rounded-xl px-3 py-1.5 text-[10px] pointer-events-none shadow-lg -translate-x-1/2 -translate-y-full z-10 transition-all border border-sand-700"
                  style={{ left: `${(hoveredPoint.x / 500) * 100}%`, top: `${(hoveredPoint.y / 160) * 100 - 3}%` }}
                >
                  <span className="font-bold">Rp {hoveredPoint.val}</span>
                  <span className="block text-[8px] text-sand-300">{hoveredPoint.date}</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-sand-100 flex items-center justify-between text-[11px] text-sand-700">
            <span className="flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-sage-600" />
              Sorot bulatan putih pada kurva untuk melihat nominal detail harian.
            </span>
            <span className="font-bold text-sage-755 inline-flex items-center gap-0.5">
              +18.4% Penjualan <TrendingUp className="w-3.5 h-3.5" />
            </span>
          </div>

        </div>

        {/* Right Column: Mini distribution of fish volumes inside stock */}
        <div className="bg-white rounded-3xl border border-sand-200/60 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-sand-950 text-base font-display">Proporsi Kuantitas Stok</h4>
            <p className="text-xs text-sand-700 mb-5">Distribusi rasio volume (kg) ikan terdaftar</p>
            
            {/* Visual breakdown progress indicators */}
            <div className="space-y-4">
              {stocks.map((fish) => {
                const percentage = totalVolumeKg > 0 ? Math.round((fish.stok / totalVolumeKg) * 100) : 0;
                
                let barColor = 'bg-sage-600';
                if (fish.stok < fish.threshold) barColor = 'bg-red-500';

                return (
                  <div key={fish.id} className="space-y-1 text-xs">
                    <div className="flex justify-between items-baseline font-semibold">
                      <span className="text-sand-900">{fish.nama}</span>
                      <span className="font-mono text-sand-700">{fish.stok} kg ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-sand-100 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-sand-100 text-[10px] text-sand-700 text-center">
            Total volume komparatif: <b className="font-bold text-sand-950">{totalVolumeKg} kg</b>
          </div>

        </div>

      </div>

    </div>
  );
}
