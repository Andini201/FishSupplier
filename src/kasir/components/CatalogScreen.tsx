import { useState } from 'react';
import { Eye, Plus, Search, Tag } from 'lucide-react';
import { FishCategory, FishProductLive } from '../types';

interface CatalogScreenProps {
  onAddToCart: (product: FishProductLive) => void;
  catalog: FishProductLive[];
}

type FilterKey = 'semua' | FishCategory;

export default function CatalogScreen({ onAddToCart, catalog }: CatalogScreenProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterKey>('semua');

  const filtered = catalog.filter((p) => {
    const matchesFilter = filter === 'semua' || p.kategori === filter;
    const matchesQuery = p.nama.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="px-5 pt-5 pb-4">
      <h1 className="font-display text-3xl font-extrabold text-sand-900 leading-tight">Katalog Ikan</h1>
      <p className="text-sand-700/80 text-sm mt-1">Ridwan Supplier</p>

      <div className="mt-4 relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-sand-700/60" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari ikan favorit Anda..."
          className="w-full bg-sand-200/70 rounded-full py-3 pl-11 pr-4 text-sm text-sand-900 placeholder:text-sand-700/60 outline-none focus:ring-2 focus:ring-sage-600/40"
        />
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
        {(
          [
            { key: 'semua', label: 'Semua' },
            { key: 'segar', label: 'Ikan Segar' },
            { key: 'seafood', label: 'Kerang & Seafood' },
          ] as { key: FilterKey; label: string }[]
        ).map((chip) => (
          <button
            key={chip.key}
            onClick={() => setFilter(chip.key)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              filter === chip.key
                ? 'bg-sage-700 text-white'
                : 'bg-sand-200/70 text-sand-800 hover:bg-sand-200'
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        {filtered.map((product) => {
          const isOutOfStock = product.stokTersedia !== undefined && product.stokTersedia <= 0;

          return (
            <div key={product.id} className="bg-sand-50 rounded-2xl p-3 border border-sand-200/70">
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-sand-200 relative">
                <img
                  src={product.gambar}
                  alt={product.nama}
                  className={`w-full h-full object-cover ${isOutOfStock ? 'grayscale opacity-60' : ''}`}
                />
                {isOutOfStock && (
                  <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                    Stok Habis
                  </span>
                )}
              </div>
              <p className="font-display font-bold text-sand-900 mt-3">{product.nama}</p>
              {product.promo ? (
                <p className="text-amber-700 font-semibold text-sm">Penawaran Khusus</p>
              ) : (
                <p className="text-sage-700 font-semibold text-sm">
                  Rp {Math.round(product.hargaPerKg / 1000)}rb<span className="text-sand-700/70 font-normal">/kg</span>
                </p>
              )}
              {product.stokTersedia !== undefined && !isOutOfStock && (
                <p className="text-[11px] text-sand-700/70 mt-0.5">Stok: {product.stokTersedia} kg</p>
              )}

              {product.promo ? (
                <button className="mt-2.5 w-full bg-sage-100 text-sage-800 font-semibold text-sm py-2 rounded-full flex items-center justify-center gap-1.5 active:scale-95 transition-transform">
                  <Eye size={16} /> Lihat
                </button>
              ) : (
                <button
                  onClick={() => onAddToCart(product)}
                  disabled={isOutOfStock}
                  className="mt-2.5 w-full bg-sage-600 disabled:bg-sand-300 disabled:cursor-not-allowed text-white font-semibold text-sm py-2 rounded-full flex items-center justify-center gap-1.5 active:scale-95 transition-transform hover:bg-sage-700"
                >
                  <Plus size={16} /> {isOutOfStock ? 'Stok Habis' : 'Tambah'}
                </button>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <p className="col-span-2 text-center text-sand-700/70 text-sm py-8">
            Tidak ada ikan yang cocok dengan pencarian.
          </p>
        )}
      </div>

      <div className="mt-5 bg-amber-700 rounded-2xl p-5 text-sand-50 relative overflow-hidden">
        <Tag size={64} className="absolute -right-2 -bottom-2 text-amber-600/40" />
        <p className="font-display text-xl font-extrabold leading-tight">Spesial Mingguan</p>
        <p className="text-sm mt-1.5 max-w-[85%] text-amber-50/90">
          Diskon 20% untuk semua impor Salmon minggu ini (Januari 2025).
        </p>
        <button className="mt-3 bg-amber-900/80 text-white text-sm font-semibold px-4 py-2 rounded-full active:scale-95 transition-transform">
          Klaim Penawaran
        </button>
      </div>
    </div>
  );
}