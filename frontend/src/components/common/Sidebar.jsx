import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Building2, Users2, UserCog, BarChart3, CreditCard, Settings2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const LINKS = {
  owner: [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/properties', label: 'Properties', icon: Building2 },
    { to: '/leads', label: 'Leads', icon: Users2 },
    { to: '/employees', label: 'Employees', icon: UserCog },
    { to: '/reports', label: 'Reports', icon: BarChart3 },
    { to: '/visiting-card', label: 'Visiting Card', icon: CreditCard },
    { to: '/settings', label: 'Settings', icon: Settings2 },
  ],
  teamLeader: [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/properties', label: 'Properties', icon: Building2 },
    { to: '/leads', label: 'Leads', icon: Users2 },
    { to: '/employees', label: 'My Team', icon: UserCog },
    { to: '/reports', label: 'Team Reports', icon: BarChart3 },
    { to: '/visiting-card', label: 'Visiting Card', icon: CreditCard },
  ],
  salesEmployee: [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/properties', label: 'Properties', icon: Building2 },
    { to: '/leads', label: 'My Leads', icon: Users2 },
    { to: '/reports', label: 'My Performance', icon: BarChart3 },
    { to: '/visiting-card', label: 'Visiting Card', icon: CreditCard },
  ],
};

export default function Sidebar() {
  const { role } = useAuth();
  const links = LINKS[role] || [];

  return (
    <nav className="hidden md:block w-60 bg-white border-r h-[calc(100vh-4rem)] p-4">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-sm font-medium border-l-4 transition ${
              isActive
                ? 'bg-primary/10 text-secondary border-secondary'
                : 'text-gray-600 border-transparent hover:bg-bg hover:border-gray-200'
            }`
          }
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
