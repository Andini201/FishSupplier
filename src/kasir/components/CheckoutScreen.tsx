import { useState } from 'react';
import { CalendarDays, ChevronDown, Info, ShieldCheck } from 'lucide-react';
import { CartItem, PaymentMethod } from '../types';

interface CheckoutScreenProps {
  cart: CartItem[];
  onConfirm: (details: { alamat: string; tanggalPengiriman: string; metodePembayaran: PaymentMethod }) => void;
  submitting?: boolean;
}

const PAYMENT_METHODS: PaymentMethod[] = ['Transfer Bank', 'COD (Bayar di Tempat)', 'E-Wallet'];

export default function CheckoutScreen({ cart, onConfirm, submitting = false }: CheckoutScreenProps) {
  const [alamat, setAlamat] = useState('Hotel Grand Preanger, Jl. Asia Afrika No. 81, Bandung, 40111');
  const [tanggalPengiriman, setTanggalPengiriman] = useState('');
  const [metodePembayaran, setMetodePembayaran] = useState<PaymentMethod>('Transfer Bank');
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.hargaPerKg * item.kg * item.qty, 0);

  const canConfirm = alamat.trim().length > 0 && tanggalPengiriman.trim().length > 0 && cart.length > 0 && !submitting;

  return (
    <div className="px-5 pt-5 pb-4 flex flex-col min-h-full">
      <h1 className="font-display text-3xl font-extrabold text-sand-900 leading-tight">Ringkasan Pesanan</h1>

      {/* Items */}
      <div className="mt-5 space-y-3">
        {cart.map((item) => (
          <div
            key={item.productId}
            className="bg-sand-50 rounded-2xl p-4 border border-sand-200/70 flex items-center justify-between"
          >
            <div>
              <p className="font-display font-bold text-sand-900">{item.nama}</p>
              <p className="text-sand-700/70 text-sm mt-0.5">
                {item.kg * item.qty} kg
              </p>
            </div>
            <p className="text-sage-700 font-bold">
              Rp {(item.hargaPerKg * item.kg * item.qty).toLocaleString('id-ID')}
            </p>
          </div>
        ))}
      </div>

      {/* Delivery address */}
      <div className="mt-5">
        <label className="text-sm font-bold text-sand-900">Alamat Pengiriman</label>
        <textarea
          value={alamat}
          onChange={(e) => setAlamat(e.target.value)}
          rows={3}
          className="mt-2 w-full bg-sand-100 rounded-2xl p-4 text-sm text-sand-900 outline-none focus:ring-2 focus:ring-sage-600/40 resize-none border border-sand-200/70"
        />
      </div>

      {/* Delivery date */}
      <div className="mt-5">
        <label className="text-sm font-bold text-sand-900">Tanggal Pengiriman</label>
        <div className="mt-2 relative">
          <input
            type="date"
            value={tanggalPengiriman}
            onChange={(e) => setTanggalPengiriman(e.target.value)}
            className="w-full bg-sand-100 rounded-2xl py-3.5 px-4 pr-11 text-sm text-sand-900 outline-none focus:ring-2 focus:ring-sage-600/40 border border-sand-200/70"
          />
          <CalendarDays size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-sand-700/60 pointer-events-none" />
        </div>
      </div>

      {/* Payment method */}
      <div className="mt-5 relative">
        <label className="text-sm font-bold text-sand-900">Metode Pembayaran</label>
        <button
          onClick={() => setShowPaymentOptions((v) => !v)}
          className="mt-2 w-full bg-sand-100 rounded-2xl py-3.5 px-4 text-sm text-sand-900 flex items-center justify-between border border-sand-200/70"
        >
          <span>{metodePembayaran}</span>
          <ChevronDown size={18} className={`text-sand-700/60 transition-transform ${showPaymentOptions ? 'rotate-180' : ''}`} />
        </button>

        {showPaymentOptions && (
          <div className="mt-2 bg-sand-50 rounded-2xl border border-sand-200/70 overflow-hidden shadow-sm">
            {PAYMENT_METHODS.map((method) => (
              <button
                key={method}
                onClick={() => {
                  setMetodePembayaran(method);
                  setShowPaymentOptions(false);
                }}
                className={`w-full text-left px-4 py-3 text-sm transition-colors ${
                  method === metodePembayaran ? 'bg-sage-100 text-sage-800 font-semibold' : 'text-sand-800 hover:bg-sand-100'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info note */}
      <div className="mt-5 bg-sky-50 border border-sky-100 rounded-2xl p-4 flex gap-2.5">
        <Info size={18} className="text-sky-600 shrink-0 mt-0.5" />
        <p className="text-sm text-sky-800">
          Pengiriman dilakukan antara jam 08:00 - 10:00 pagi untuk menjaga kesegaran kualitas ikan terbaik kami.
        </p>
      </div>

      {/* Sticky total + confirm */}
      <div className="mt-6 sticky bottom-0 bg-sand-100 pt-4 pb-1 -mx-5 px-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-sand-700/80">Total Pembayaran</p>
            <p className="font-display text-2xl font-extrabold text-sage-700">
              Rp {total.toLocaleString('id-ID')}
            </p>
          </div>
          <span className="flex items-center gap-1 bg-sand-200 text-sand-800 text-[11px] font-bold px-2.5 py-1 rounded-full">
            <ShieldCheck size={12} /> PEMBAYARAN AMAN
          </span>
        </div>

        <button
          disabled={!canConfirm}
          onClick={() => onConfirm({ alamat, tanggalPengiriman, metodePembayaran })}
          className={`mt-4 w-full font-bold py-3.5 rounded-full flex items-center justify-center gap-2 transition-transform ${
            canConfirm
              ? 'bg-sage-700 hover:bg-sage-800 text-white active:scale-95'
              : 'bg-sand-300 text-sand-700/60 cursor-not-allowed'
          }`}
        >
          {submitting ? 'Mengirim...' : <>Konfirmasi Pesanan <span aria-hidden>→</span></>}
        </button>
      </div>
    </div>
  );
}
