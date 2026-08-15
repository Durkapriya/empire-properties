import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Building2, Users2, UserCog, BarChart3, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

// App-style bottom tab bar shown only on small screens (phones), so the
// staff app feels like a normal installed app rather than a website.
// Tabs are tailored per role so Owner/Team Leader can reach Employees
// quickly, while Sales Employees see Reports instead.
const LINKS_BY_ROLE = {
  owner: [
    { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
    { to: '/properties', label: 'Properties', icon: Building2 },
    { to: '/leads', label: 'Leads', icon: Users2 },
    { to: '/employees', label: 'Employees', icon: UserCog },
    { to: '/profile', label: 'Profile', icon: User },
  ],
  teamLeader: [
    { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
    { to: '/properties', label: 'Properties', icon: Building2 },
    { to: '/leads', label: 'Leads', icon: Users2 },
    { to: '/employees', label: 'My Team', icon: UserCog },
    { to: '/profile', label: 'Profile', icon: User },
  ],
  salesEmployee: [
    { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
    { to: '/properties', label: 'Properties', icon: Building2 },
    { to: '/leads', label: 'Leads', icon: Users2 },
    { to: '/reports', label: 'Reports', icon: BarChart3 },
    { to: '/profile', label: 'Profile', icon: User },
  ],
};

export default function MobileBottomNav() {
  const { role } = useAuth();
  const links = LINKS_BY_ROLE[role] || LINKS_BY_ROLE.salesEmployee;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-[0_-2px_8px_rgba(0,0,0,0.06)] flex justify-around items-center h-16 z-20 pb-[env(safe-area-inset-bottom)]">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium px-2 ${
              isActive ? 'text-secondary' : 'text-gray-400'
            }`
          }
        >
          <Icon size={20} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}