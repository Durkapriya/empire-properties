import { useState } from 'react';
import { Menu } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import MobileMenuDrawer from './MobileMenuDrawer';

export default function Navbar() {
  const { profile, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="h-16 bg-gradient-to-r from-primary to-[#2A1550] text-white flex items-center justify-between px-4 sm:px-6 shadow-md z-10">
        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={() => setMenuOpen(true)} className="md:hidden text-white p-1 -ml-1">
            <Menu size={24} />
          </button>
          <img src="/logo.png" alt="Empire Properties" className="h-11 w-11 object-contain rounded-full bg-slate-50 p-1 shadow" />
          <div className="leading-tight">
            <span className="font-bold text-lg tracking-tight block">Empire Properties</span>
            <span className="text-[10px] text-secondary/90 italic hidden sm:block">Elegance in every square foot</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm opacity-90 hidden sm:inline">{profile?.name} · {profile?.role}</span>
          <button onClick={logout} className="text-sm bg-secondary hover:bg-secondary/90 text-primary px-4 py-1.5 rounded-full font-semibold shadow transition">
            Logout
          </button>
        </div>
      </header>

      <MobileMenuDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
