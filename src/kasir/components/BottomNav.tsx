import { Home, ShoppingCart, User } from 'lucide-react';
import { ActiveScreen } from '../types';

interface BottomNavProps {
  activeScreen: ActiveScreen;
  cartCount: number;
  onNavigate: (screen: ActiveScreen) => void;
}

export default function BottomNav({ activeScreen, cartCount, onNavigate }: BottomNavProps) {
  const isPesananActive = activeScreen === 'pesanan' || activeScreen === 'keranjang' || activeScreen === 'checkout';

  return (
    <div className="sticky bottom-0 z-10 bg-sand-50 border-t border-sand-200/70 px-4 pt-2 pb-4 flex items-center justify-between">
      <button
        onClick={() => onNavigate('katalog')}
        className={`flex-1 flex flex-col items-center gap-1 py-1 transition-colors ${
          activeScreen === 'katalog' ? 'text-sage-700' : 'text-sand-700/70'
        }`}
      >
        <Home size={20} />
        <span className="text-[11px] font-semibold uppercase tracking-wide">Beranda</span>
      </button>

      <button
        onClick={() => onNavigate('pesanan')}
        className={`relative flex-1 -mt-6 flex flex-col items-center gap-1 py-2 rounded-full transition-colors ${
          isPesananActive ? 'bg-sage-600 text-white shadow-lg shadow-sage-900/20' : 'bg-sage-100 text-sage-700'
        }`}
      >
        <ShoppingCart size={20} />
        {cartCount > 0 && (
          <span className="absolute -top-1 right-6 bg-amber-500 text-white text-[10px] font-bold rounded-full w-4.5 h-4.5 min-w-[18px] h-[18px] flex items-center justify-center">
            {cartCount}
          </span>
        )}
        <span className="text-[11px] font-semibold uppercase tracking-wide">Pesanan</span>
      </button>

{/* GANTI BUTTON AKUN JADI SEPERTI INI */}
<button
  onClick={() => onNavigate('akun')} // <-- Ubah 'katalog' menjadi 'akun'
  className={`flex-1 flex flex-col items-center gap-1 py-1 transition-colors ${
    activeScreen === 'akun' ? 'text-sage-700' : 'text-sand-700/70'
  }`}
>
  <User size={20} />
  <span className="text-[11px] font-semibold uppercase tracking-wide">Akun</span>
</button>
    </div>
  );
}
