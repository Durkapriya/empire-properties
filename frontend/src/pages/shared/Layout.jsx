import { Outlet } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import MobileBottomNav from '../../components/common/MobileBottomNav';

// Shared shell for every authenticated screen — Navbar + role-aware Sidebar
// (desktop) or bottom tab bar (mobile) wrapping whichever page the route
// resolves to.
export default function Layout() {
  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 bg-bg min-h-[calc(100vh-4rem)] pb-24 md:pb-6">
          <Outlet />
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
}
