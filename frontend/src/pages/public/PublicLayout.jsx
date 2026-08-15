import { Outlet, Link } from 'react-router-dom';

// Header + footer shell for the public, no-login customer-facing site.
export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <header className="bg-gradient-to-r from-primary to-[#2A1550] text-white sticky top-0 z-10 shadow-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="Empire Properties" className="h-10 w-10 object-contain rounded-full bg-slate-50 p-1" />
            <span className="font-bold text-lg tracking-tight">Empire Properties</span>
          </Link>
          <Link to="/login" className="text-sm bg-secondary text-primary px-4 py-1.5 rounded-full font-semibold shadow hover:bg-secondary/90 transition">
            Staff Login
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        <Outlet />
      </main>

      <footer className="bg-charcoal text-white/70 text-sm py-6 mt-8">
        <div className="max-w-6xl mx-auto px-6">
          <p className="font-semibold text-white mb-1">Empire Properties</p>
          <p className="italic text-white/50 mb-2">Elegance in every square foot</p>
          <p>Nambikkai Munai Vazhagam, 2nd Floor, Suramangalam Main Road, Thiruvagoundanoor, Salem - 636 005</p>
          <p>empirepropertiesindia@gmail.com · www.empireproperties.co.in</p>
        </div>
      </footer>
    </div>
  );
}
