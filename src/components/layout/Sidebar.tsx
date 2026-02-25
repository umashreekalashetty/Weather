import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Cloud,
  CalendarDays,
  History,
  Waves,
  MapPin,
  Settings,
} from 'lucide-react';
import { APP_NAME } from '../../utils/constants';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { path: '/', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { path: '/current', label: 'Current', icon: <Cloud className="w-5 h-5" /> },
  { path: '/forecast', label: 'Forecast', icon: <CalendarDays className="w-5 h-5" /> },
  { path: '/historical', label: 'Historical', icon: <History className="w-5 h-5" /> },
  { path: '/marine', label: 'Marine', icon: <Waves className="w-5 h-5" /> },
  { path: '/locations', label: 'Locations', icon: <MapPin className="w-5 h-5" /> },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 h-screen fixed left-0 top-0 z-50 flex flex-col">
      {/* Glass background */}
      <div className="absolute inset-0 bg-navy-900/90 backdrop-blur-xl border-r border-white/[0.08]" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col h-full p-6">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center">
            <Cloud className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">{APP_NAME}</h1>
            <p className="text-xs text-slate-400">Weather Intelligence</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-4 py-3 rounded-xl
                    transition-all duration-200
                    ${isActive 
                      ? 'bg-accent-cyan/20 text-white border border-accent-cyan/30' 
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                    }
                  `}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom section */}
        <div className="pt-6 border-t border-white/[0.08]">
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.05] transition-all duration-200 w-full">
            <Settings className="w-5 h-5" />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
