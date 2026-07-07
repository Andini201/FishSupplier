/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { OrderStatus } from '../types';

interface StatusBadgeProps {
  status: OrderStatus;
  onClick?: () => void;
  interactive?: boolean;
}

export default function StatusBadge({ status, onClick, interactive = false }: StatusBadgeProps) {
  let colorClasses = '';
  let dotColor = '';

  switch (status) {
    case 'Dikirim':
      colorClasses = 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 border border-emerald-200/50';
      dotColor = 'bg-emerald-500';
      break;
    case 'Diproses':
      colorClasses = 'bg-amber-50 text-amber-700 hover:bg-amber-100/80 border border-amber-200/50';
      dotColor = 'bg-amber-500';
      break;
    case 'Selesai':
      colorClasses = 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100/80 border border-indigo-200/50';
      dotColor = 'bg-indigo-500';
      break;
    default:
      colorClasses = 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/50';
      dotColor = 'bg-slate-400';
  }

  return (
    <button
      type="button"
      onClick={interactive ? onClick : undefined}
      disabled={!interactive}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all select-none ${colorClasses} ${
        interactive ? 'cursor-pointer active:scale-95' : 'cursor-default'
      }`}
    >
      <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${dotColor}`} />
      <span>{status}</span>
    </button>
  );
}
