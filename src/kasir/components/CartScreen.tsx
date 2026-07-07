import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { CartItem } from '../types';

interface CartScreenProps {
  cart: CartItem[];
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onRemove: (productId: string) => void;
  onCheckout: () => void;
}

export default function CartScreen({ cart, onIncrease, onDecrease, onRemove, onCheckout }: CartScreenProps) {
  const subtotal = cart.reduce((sum, item) => sum + item.hargaPerKg * item.kg * item.qty, 0);

  return (
    <div className="px-5 pt-5 pb-4">
      <h1 className="font-display text-3xl font-extrabold text-sand-900 leading-tight">Keranjang Belanja</h1>
      <p className="text-sand-700/80 text-sm mt-1">Cek kembali pesanan anda sebelum melakukan pembayaran</p>

      {cart.length === 0 ? (
        <div className="mt-16 flex flex-col items-center text-center text-sand-700/70">
          <ShoppingBag size={40} className="mb-3 text-sand-400" />
          <p className="font-semibold text-sand-800">Keranjang masih kosong</p>
          <p className="text-sm mt-1">Yuk tambahkan ikan favorit dari katalog.</p>
        </div>
      ) : (
        <>
          <div className="mt-5 space-y-4">
            {cart.map((item) => (
              <div key={item.productId} className="bg-sand-50 rounded-2xl p-4 border border-sand-200/70 flex gap-3">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-sand-200 shrink-0">
                  <img src={item.gambar} alt={item.nama} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-sand-900">{item.nama}</p>
                      <p className="text-sand-700/70 text-xs mt-0.5">
                        {item.kg}kg · {item.kualitas}
                      </p>
                    </div>
                    <button
                      onClick={() => onRemove(item.productId)}
                      className="text-sand-700/50 hover:text-red-600 transition-colors shrink-0"
                      aria-label={`Hapus ${item.nama}`}
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <p className="text-sage-700 font-bold">
                      Rp {(item.hargaPerKg * item.kg).toLocaleString('id-ID')}
                    </p>
                    <div className="flex items-center gap-2.5 bg-sand-100 rounded-full px-1.5 py-1">
                      <button
                        onClick={() => onDecrease(item.productId)}
                        className="w-6 h-6 rounded-full bg-sand-50 border border-sand-300 flex items-center justify-center active:scale-90 transition-transform"
                        aria-label="Kurangi"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="text-sm font-semibold w-4 text-center">{item.qty}</span>
                      <button
                        onClick={() => onIncrease(item.productId)}
                        className="w-6 h-6 rounded-full bg-sage-600 text-white flex items-center justify-center active:scale-90 transition-transform"
                        aria-label="Tambah"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-6 bg-sand-200/60 rounded-2xl p-5">
            <p className="font-display font-bold text-sand-900 mb-3">Ringkasan</p>
            <div className="flex items-center justify-between text-sm text-sand-800">
              <span>Subtotal</span>
              <span>Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>
            <div className="border-t border-sand-300/60 my-3" />
            <div className="flex items-center justify-between">
              <span className="font-bold text-sand-900">Total</span>
              <span className="font-display font-bold text-sage-700 text-lg">
                Rp {subtotal.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          <button
            onClick={onCheckout}
            className="mt-4 w-full bg-sage-700 hover:bg-sage-800 text-white font-bold py-3.5 rounded-full flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            Bayar Sekarang <span aria-hidden>→</span>
          </button>
        </>
      )}
    </div>
  );
}
