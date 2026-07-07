import { ArrowLeft, Fish, Menu, Search } from 'lucide-react';

interface TopBarProps {
  onBack?: () => void;
  onSearchClick?: () => void;
}

export default function TopBar({ onBack, onSearchClick }: TopBarProps) {
  return (
    <div className="flex items-center justify-between px-5 py-4 bg-sand-50 sticky top-0 z-10 border-b border-sand-200/70">
      {onBack ? (
        <button
          onClick={onBack}
          className="p-1 -ml-1 text-sand-800 active:scale-90 transition-transform"
          aria-label="Kembali"
        >
          <ArrowLeft size={22} />
        </button>
      ) : (
        <button className="p-1 -ml-1 text-sand-800 active:scale-90 transition-transform" aria-label="Menu">
          <Menu size={22} />
        </button>
      )}

      <div className="flex items-center gap-1.5">
        <Fish size={18} className="text-sage-700" />
        <span className="font-display font-bold text-sage-800 text-lg">Fish Supplier</span>
      </div>

      <button
        onClick={onSearchClick}
        className="p-1 -mr-1 text-sand-800 active:scale-90 transition-transform"
        aria-label="Cari"
      >
        <Search size={20} />
      </button>
    </div>
  );
}
