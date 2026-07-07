import { useState } from 'react';
import { ShieldCheck, Lock, User } from 'lucide-react';
import { db } from '../lib/firebase'; // Pastikan path firebase config kamu sudah benar

interface LoginScreenProps {
  onLoginSuccess: (username: string, role: 'admin' | 'kasir') => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Kita langsung tembak nama dokumen di Firestore (misal: 'Admin' atau 'Kasir1')
      // Karena inputmu kasir1 (k kecil), kita buat dinamis agar mencocokkan dokumennya
      const docName = username === 'kasir1' ? 'Kasir1' : 'Admin';

      const { doc, getDoc } = await import('firebase/firestore');
      const userDocRef = doc(db, 'users', docName);
      const userSnapshot = await getDoc(userDocRef);
      setLoading(false);

      if (userSnapshot.exists()) {
        const userData = userSnapshot.data();

        // Cocokkan password
        if (userData.password === password) {
          // Berhasil login! Kirim username asli dari DB dan role-nya
          onLoginSuccess(userData.username || username, userData.role);
        } else {
          setError('Username atau password salah!');
        }
      } else {
        setError('Akun tidak ditemukan di database!');
      }
    } catch (err) {
      setLoading(false);
      setError('Terjadi kesalahan koneksi ke database.');
      console.error(err);
    }
  };

  return (
    <div className="flex-grow bg-sand-50 p-6 flex flex-col justify-center items-center min-h-[700px]">
      <div className="w-full flex flex-col items-center mb-8">
        <div className="w-16 h-16 bg-sage-600 rounded-2xl flex items-center justify-center text-white shadow-md shadow-sage-900/10 mb-3">
          <ShieldCheck size={36} />
        </div>
        <h1 className="text-2xl font-bold text-sand-900">Fish Supplier</h1>
        <p className="text-xs text-sand-700/60 font-medium tracking-wide mt-1 uppercase">Cloud Portal Login</p>
      </div>

      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold p-3 rounded-xl text-center">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-sand-700/80 uppercase tracking-wider">Username</label>
          <div className="relative flex items-center">
            <User size={18} className="absolute left-4 text-sand-700/40" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username..."
              required
              disabled={loading}
              className="w-full bg-sand-100 border border-sand-200 text-sand-900 text-sm py-3.5 pl-11 pr-4 rounded-2xl outline-none focus:border-sage-500 focus:bg-white transition-all disabled:opacity-50"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-sand-700/80 uppercase tracking-wider">Password PIN</label>
          <div className="relative flex items-center">
            <Lock size={18} className="absolute left-4 text-sand-700/40" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              disabled={loading}
              className="w-full bg-sand-100 border border-sand-200 text-sand-900 text-sm py-3.5 pl-11 pr-4 rounded-2xl outline-none focus:border-sage-500 focus:bg-white transition-all disabled:opacity-50"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 bg-sage-600 hover:bg-sage-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-sage-900/10 transition-colors text-sm disabled:bg-sage-400"
        >
          {loading ? 'Memvalidasi...' : 'Masuk ke Sistem'}
        </button>
      </form>
    </div>
  );
}