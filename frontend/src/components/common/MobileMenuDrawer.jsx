import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Building2, Users2, UserCog, BarChart3, CreditCard, Settings2, User, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

// Full menu for every role, reachable via the hamburger icon on mobile —
// a superset of the bottom tab bar so nothing is ever out of reach.
const LINKS = {
  owner: [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/properties', label: 'Properties', icon: Building2 },
    { to: '/leads', label: 'Leads', icon: Users2 },
    { to: '/employees', label: 'Employees', icon: UserCog },
    { to: '/reports', label: 'Reports', icon: BarChart3 },
    { to: '/visiting-card', label: 'Visiting Card', icon: CreditCard },
    { to: '/profile', label: 'Profile', icon: User },
    { to: '/settings', label: 'Settings', icon: Settings2 },
  ],
  teamLeader: [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/properties', label: 'Properties', icon: Building2 },
    { to: '/leads', label: 'Leads', icon: Users2 },
    { to: '/employees', label: 'My Team', icon: UserCog },
    { to: '/reports', label: 'Team Reports', icon: BarChart3 },
    { to: '/visiting-card', label: 'Visiting Card', icon: CreditCard },
    { to: '/profile', label: 'Profile', icon: User },
  ],
  salesEmployee: [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/properties', label: 'Properties', icon: Building2 },
    { to: '/leads', label: 'My Leads', icon: Users2 },
    { to: '/reports', label: 'My Performance', icon: BarChart3 },
    { to: '/visiting-card', label: 'Visiting Card', icon: CreditCard },
    { to: '/profile', label: 'Profile', icon: User },
  ],
};

export default function MobileMenuDrawer({ isOpen, onClose }) {
  const { role, profile } = useAuth();
  const links = LINKS[role] || LINKS.salesEmployee;

  if (!isOpen) return null;

  return (
    <div className="md:hidden fixed inset-0 z-40">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Drawer */}
      <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-cardborder bg-gradient-to-r from-primary to-[#2A1550]">
          <div className="flex items-center gap-3">
            {profile?.photoUrl ? (
              <img src={profile.photoUrl} className="w-10 h-10 rounded-full object-cover" alt={profile?.name} />
            ) : (
              <div className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center font-bold">
                {profile?.name?.[0]?.toUpperCase() || '?'}
              </div>
            )}
            <div>
              <p className="text-white font-semibold text-sm">{profile?.name || 'User'}</p>
              <p className="text-secondary text-xs">{role}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white">
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg mb-1 text-sm font-medium border-l-4 transition ${
                  isActive
                    ? 'bg-primary/10 text-secondary border-secondary'
                    : 'text-gray-600 border-transparent hover:bg-bg'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}