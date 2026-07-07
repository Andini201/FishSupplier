import { useEffect, useMemo, useState } from 'react';
import TopBar from './components/TopBar';
import BottomNav from './components/BottomNav';
import CatalogScreen from './components/CatalogScreen';
import CartScreen from './components/CartScreen';
import CheckoutScreen from './components/CheckoutScreen';
import OrdersScreen from './components/OrdersScreen';
import AccountScreen from './components/AccountScreen'; // <-- 1. Import komponen Akun baru
import { createPesanan, subscribePesanan } from '../lib/pesananService';
import { subscribeStok, StokWithId } from '../lib/stokService';
import { CATALOG } from './mockData';
import { ActiveScreen, CartItem, CashierOrder, FishProductLive, PaymentMethod } from './types';

const DEFAULT_KG: Record<string, { kg: number; kualitas: string }> = {
  'p-bandeng': { kg: 5, kualitas: 'Tangkapan Segar' },
  'p-kakap': { kg: 3, kualitas: 'Kualitas Premium' },
  'p-teri': { kg: 1, kualitas: 'Teri Medan Asli' },
  'p-tiram': { kg: 2, kualitas: 'Lusin, Sambal Matah' },
};

export default function App() {
  const [screen, setScreen] = useState<ActiveScreen>('katalog');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<CashierOrder[]>([]);
  const [stoks, setStoks] = useState<StokWithId[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Cek role login
  useEffect(() => {
    const role = localStorage.getItem('user_role');
    if (!role || role !== 'kasir') {
      window.location.href = '/index.html';
    }
  }, []);

  // Subscribe pesanan (Firestore) + load cart dari localStorage
  useEffect(() => {
    const unsubscribe = subscribePesanan((list) => {
      const mapped: CashierOrder[] = list.map((p) => ({
        id: p.id,
        tanggal: p.tanggal_pengiriman || new Date().toISOString().slice(0, 10),
        status: p.status_pesanan,
        items: p.items.map((i) => ({
          nama: i.nama,
          kg: i.kg ?? 0,
          hargaPerKg: i.hargaPerKg ?? 0,
          qty: i.qty,
          gambar: i.gambar ?? '',
        })),
        alamat: p.alamat_pengiriman,
        tanggalPengiriman: p.tanggal_pengiriman,
        metodePembayaran: p.metode_pembayaran as CashierOrder['metodePembayaran'],
        total: p.total_harga,
      }));
      setOrders(mapped);
    });

    const savedCart = localStorage.getItem('cashier_cart');
    if (savedCart) setCart(JSON.parse(savedCart));

    return () => unsubscribe();
  }, []);

  // Subscribe stok (Firestore) secara real-time, terpisah dari efek pesanan
  useEffect(() => {
    const unsubscribe = subscribeStok((list) => setStoks(list));
    return () => unsubscribe();
  }, []);

  // Gabungkan CATALOG statis dengan data stok live dari admin
  const liveCatalog: FishProductLive[] = useMemo(() => {
    return CATALOG.map((product) => {
      if (!product.stockId) return product;
      const match = stoks.find((s) => s.id === product.stockId);
      if (!match) return product;
      return {
        ...product,
        hargaPerKg: match.hargaPerKg,
        gambar: match.gambar || product.gambar,
        stokTersedia: match.stok,
      };
    });
  }, [stoks]);

  const saveCart = (updated: CartItem[]) => {
    setCart(updated);
    localStorage.setItem('cashier_cart', JSON.stringify(updated));
  };

  // --- Aksi Keranjang ---
  const handleAddToCart = (product: FishProductLive) => {
    const existing = cart.find((c) => c.productId === product.id);
    if (existing) {
      saveCart(cart.map((c) => (c.productId === product.id ? { ...c, qty: c.qty + 1 } : c)));
      return;
    }
    const defaults = DEFAULT_KG[product.id] ?? { kg: 1, kualitas: 'Standar' };
    const newItem: CartItem = {
      productId: product.id,
      nama: `Ikan ${product.nama}`,
      kualitas: defaults.kualitas,
      kg: defaults.kg,
      hargaPerKg: product.hargaPerKg,
      gambar: product.gambar,
      qty: 1,
    };
    saveCart([...cart, newItem]);
    setScreen('katalog');
  };

  const handleIncrease = (productId: string) => {
    saveCart(cart.map((c) => (c.productId === productId ? { ...c, qty: c.qty + 1 } : c)));
  };

  const handleDecrease = (productId: string) => {
    saveCart(
      cart
        .map((c) => (c.productId === productId ? { ...c, qty: c.qty - 1 } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const handleRemove = (productId: string) => {
    saveCart(cart.filter((c) => c.productId !== productId));
  };

  // --- Checkout & Konfirmasi Pesanan ---
  const handleConfirmOrder = async (details: {
    alamat: string;
    tanggalPengiriman: string;
    metodePembayaran: PaymentMethod;
  }) => {
    const total = cart.reduce((sum, item) => sum + item.hargaPerKg * item.kg * item.qty, 0);

    setIsSubmitting(true);
    try {
      await createPesanan({
        source: 'kasir',
        nama_pemesan: details.alamat,
        alamat_pengiriman: details.alamat,
        tanggal_pengiriman: details.tanggalPengiriman,
        metode_pembayaran: details.metodePembayaran,
        total_harga: total,
        ongkir: 0,
        status_pesanan: 'Diproses',
        items: cart.map((c) => ({
          nama: c.nama,
          kg: c.kg * c.qty,
          hargaPerKg: c.hargaPerKg,
          qty: c.qty,
          gambar: c.gambar,
        })),
      });

      saveCart([]);
      setScreen('pesanan');
    } catch (error) {
      console.error('Gagal menyimpan pesanan ke Firestore:', error);
      alert('Gagal mengirim pesanan. Periksa koneksi internet, lalu coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- Aksi Keluar / Logout ---
  const handleLogout = () => {
    if (confirm('Apakah Anda yakin ingin keluar dari aplikasi?')) {
      localStorage.removeItem('cashier_session');
      localStorage.removeItem('user_role');
      localStorage.removeItem('cashier_cart');
      window.location.href = '/index.html';
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-sand-100 flex justify-center font-sans">
      <div className="w-full max-w-md bg-sand-100 min-h-screen flex flex-col shadow-xl shadow-sand-900/5">
        <TopBar
          onBack={screen === 'checkout' ? () => setScreen('keranjang') : undefined}
        />

        <main className="flex-1 overflow-y-auto flex flex-col">
          {screen === 'katalog' && <CatalogScreen onAddToCart={handleAddToCart} catalog={liveCatalog} />}

          {screen === 'keranjang' && (
            <CartScreen
              cart={cart}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              onRemove={handleRemove}
              onCheckout={() => setScreen('checkout')}
            />
          )}

          {screen === 'checkout' && (
            <CheckoutScreen cart={cart} onConfirm={handleConfirmOrder} submitting={isSubmitting} />
          )}

          {screen === 'pesanan' && <OrdersScreen orders={orders} />}

          {screen === 'akun' && <AccountScreen onLogout={handleLogout} />}
        </main>

        <BottomNav
          activeScreen={screen}
          cartCount={cartCount}
          onNavigate={(target) => {
            if (target === 'pesanan') {
              setScreen(cart.length > 0 ? 'keranjang' : 'pesanan');
            } else {
              setScreen(target);
            }
          }}
        />
      </div>
    </div>
  );
}
