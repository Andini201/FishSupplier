/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  LayoutGrid,
  ShoppingCart,
  Boxes,
  TrendingUp,
  Plus,
  HelpCircle,
  LogOut,
  Waves,
} from 'lucide-react';
import { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenNewShipment: () => void;
  onLogout: () => void; //
}

export default function Sidebar({ activeTab, setActiveTab, onOpenNewShipment, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'inventory', label: 'Inventory', icon: Boxes },
    { id: 'reports', label: 'Reports', icon: TrendingUp },
  ] as const;

  return (
    <aside className="w-64 bg-sand-100/90 border-r border-sand-200/80 p-5 flex flex-col justify-between select-none h-screen sticky top-0 shrink-0">
      
      {/* Top Brand Logo */}
      <div className="space-y-8">
        <div className="flex items-center gap-3 px-1.5 py-1">
          <div className="w-10 h-10 rounded-xl bg-sage-600 flex items-center justify-center text-white shadow-md shadow-sage-600/10 transition-transform hover:scale-105">
            <Waves className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="font-bold text-base text-sand-900 tracking-tight leading-tight font-display">
              Fish Supplier
            </h1>
            <p className="text-[10px] uppercase font-semibold text-sand-700 tracking-wider">
              Fish Supplier Portal
            </p>
          </div>
        </div>

        {/* Menu Navigation */}
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4.5 py-3.5 rounded-2xl text-sm font-semibold transition-all group relative cursor-pointer ${
                  isActive
                    ? 'bg-sage-600 text-white shadow-md shadow-sage-600/15'
                    : 'text-sand-700 hover:text-sand-900 hover:bg-sand-200/50'
                }`}
              >
                {/* Active Indicator Hover Bar */}
                {isActive && (
                  <span className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-white rounded-r-md" />
                )}
                
                <IconComponent
                  className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-sand-700 group-hover:text-sand-900'
                  }`}
                />
                
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Option Area */}
      <div className="space-y-4">
        {/* Action Button: + New Shipment */}
        <button
          onClick={onOpenNewShipment}
          className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-sage-600 text-white font-semibold text-sm rounded-2xl shadow-lg hover:bg-sage-750 transition-all hover:translate-y-[-1px] active:translate-y-[1px] cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>New Shipment</span>
        </button>

        {/* Support & Logout Options */}
        <div className="pt-3 border-t border-sand-200/60 space-y-1">
          <button
            onClick={() => alert('Support Hub: Silakan hubungi admin di helpdesk@fishsupplier.id')}
            className="w-full flex items-center gap-3 px-4.5 py-2.5 text-xs font-semibold text-sand-700 hover:text-sand-900 hover:bg-sand-200/50 rounded-xl transition-all cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-sand-750" />
            <span>Support</span>
          </button>
          
          <button
           onClick={onLogout}
            className="w-full flex items-center gap-3 px-4.5 py-2.5 text-xs font-semibold text-red-700 hover:text-red-900 hover:bg-red-50/50 rounded-xl transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

    </aside>
  );
}
