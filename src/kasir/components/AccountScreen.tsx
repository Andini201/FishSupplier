import { User, Shield, LogOut, Settings, HelpCircle } from 'lucide-react';

interface AccountScreenProps {
  onLogout: () => void;
}

export default function AccountScreen({ onLogout }: AccountScreenProps) {
  const user = {
    nama: 'Rian Kasir',
    role: 'KASIR PORTAL',
    id: 'ID-8821'
  };

  return (
    <div className="flex-grow bg-sand-50 p-6 flex flex-col gap-6 overflow-y-auto">
      {/* Profil Header */}
      <div className="bg-sand-100 border border-sand-200/70 rounded-3xl p-6 flex flex-col items-center text-center shadow-sm">
        <div className="w-20 h-20 bg-sage-600 rounded-full flex items-center justify-center text-white mb-4 shadow-inner">
          <User size={40} />
        </div>
        <h2 className="text-xl font-bold text-sand-900">{user.nama}</h2>
        <p className="text-xs font-semibold text-sage-700 tracking-wider uppercase mt-1">{user.role}</p>
        <span className="text-xs text-sand-700/50 mt-1">{user.id}</span>
      </div>

      {/* Menu Pilihan */}
      <div className="flex flex-col gap-2">
        <button className="w-full bg-sand-100 hover:bg-sand-200/50 border border-sand-200/60 p-4 rounded-2xl flex items-center gap-4 text-sand-800 transition-colors text-left">
          <Shield size={20} className="text-sage-600" />
          <div className="flex-1">
            <p className="text-sm font-semibold">Keamanan Akun</p>
            <p className="text-xs text-sand-700/50">Ubah kata sandi & PIN kasir</p>
          </div>
        </button>

        <button className="w-full bg-sand-100 hover:bg-sand-200/50 border border-sand-200/60 p-4 rounded-2xl flex items-center gap-4 text-sand-800 transition-colors text-left">
          <Settings size={20} className="text-sage-600" />
          <div className="flex-1">
            <p className="text-sm font-semibold">Pengaturan Aplikasi</p>
            <p className="text-xs text-sand-700/50">Konfigurasi printer struk & kas</p>
          </div>
        </button>

        <button className="w-full bg-sand-100 hover:bg-sand-200/50 border border-sand-200/60 p-4 rounded-2xl flex items-center gap-4 text-sand-800 transition-colors text-left">
          <HelpCircle size={20} className="text-sage-600" />
          <div className="flex-1">
            <p className="text-sm font-semibold">Pusat Bantuan</p>
            <p className="text-xs text-sand-700/50">Hubungi admin gudang utama</p>
          </div>
        </button>
      </div>

      {/* Tombol Logout */}
      <button 
        onClick={onLogout}
        className="w-full mt-auto bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 p-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-sm transition-colors shadow-sm"
      >
        <LogOut size={18} />
        Keluar Aplikasi (Sign Out)
      </button>
    </div>
  );
}