import { History } from 'lucide-react';
import { CashierOrder } from '../types';
import StatusBadge from './StatusBadge';

interface OrdersScreenProps {
  orders: CashierOrder[];
}

function formatTanggal(tanggal: string) {
  const d = new Date(tanggal);
  return d
    .toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()
    .replace('.', '');
}

function itemsSummary(order: CashierOrder) {
  return order.items.map((i) => i.nama).join(', ');
}

function totalItemCount(order: CashierOrder) {
  return order.items.reduce((sum, i) => sum + i.qty, 0);
}

const ACTION_LABEL: Record<CashierOrder['status'], string> = {
  Diproses: 'Dalam Proses',
  Dikirim: 'Lacak Paket',
  Selesai: 'Lihat Invoice',
};

export default function OrdersScreen({ orders }: OrdersScreenProps) {
  return (
    <div className="px-5 pt-5 pb-4">
      <div className="bg-sand-200/60 rounded-2xl px-5 py-4">
        <h1 className="font-display text-2xl font-extrabold text-sand-900">Informasi Pesanan</h1>
      </div>

      <div className="mt-5 space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-sand-50 rounded-2xl border border-sand-200/70 p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display font-bold text-sand-900">Pesanan #{order.id}</p>
                <p className="text-sand-700/70 text-sm mt-0.5">{formatTanggal(order.tanggal)}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>

            <div className="mt-3 flex gap-3 items-center">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-sand-200 shrink-0">
                <img src={order.items[0]?.gambar} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                {order.status !== 'Diproses' && (
                  <p className="text-sand-900 text-sm font-medium truncate">{itemsSummary(order)}</p>
                )}
                <p className="text-sand-700/70 text-sm">{totalItemCount(order)} item</p>
                {order.status === 'Diproses' && (
                  <p className="text-sand-700/60 text-xs italic mt-0.5">Diharapkan dikirim dalam 24 jam</p>
                )}
              </div>
              {order.status !== 'Diproses' && (
                <p className="ml-auto text-sage-700 font-bold shrink-0 text-right">
                  Rp {order.total.toLocaleString('id-ID')}
                </p>
              )}
            </div>

            <button
              className={`mt-4 w-full font-bold py-3 rounded-full transition-transform active:scale-95 ${
                order.status === 'Selesai'
                  ? 'bg-transparent border border-sage-700 text-sage-700'
                  : 'bg-sage-700 hover:bg-sage-800 text-white'
              }`}
            >
              {ACTION_LABEL[order.status]}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col items-center text-sand-700/50">
        <History size={22} />
        <p className="text-sm mt-1">Akhir Riwayat</p>
      </div>
    </div>
  );
}
