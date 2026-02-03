import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Heart,
  MapPin,
  Video,
  TrendingUp,
  Sun,
  Moon,
  HelpCircle,
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Network Overview' },
  { to: '/members', icon: Users, label: 'Members' },
  { to: '/staff', icon: Heart, label: 'Staff Wellbeing' },
  { to: '/locations', icon: MapPin, label: 'Locations' },
  { to: '/virtual-care', icon: Video, label: 'Virtual Care' },
  { to: '/growth', icon: TrendingUp, label: 'Growth Planning' },
];

interface SidebarProps {
  onHelpClick: () => void;
}

export function Sidebar({ onHelpClick }: SidebarProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <aside className="w-64 border-r border-zinc-200 bg-white flex flex-col h-screen shrink-0">
      {/* Logo Area */}
      <div className="h-16 px-6 flex items-center border-b border-zinc-100">
        <div className="flex items-center gap-3">
          <img src="/juno-logo.svg" alt="Juno" className="h-8" />
          <span className="text-sm font-medium text-zinc-500">Hub</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150',
                  isActive
                    ? 'bg-juno-green-light text-juno-green font-medium'
                    : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-zinc-100 space-y-4">
        {/* Help Button */}
        <button
          onClick={onHelpClick}
          className="flex items-center gap-2 px-3 py-2 w-full text-sm text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 rounded-lg transition-colors"
        >
          <HelpCircle className="h-4 w-4" />
          <span>Replay Tour</span>
        </button>

        {/* Dark Mode Toggle */}
        <div className="flex items-center justify-between px-3">
          <div className="flex items-center gap-2 text-sm text-zinc-600">
            <Sun className="h-4 w-4" />
            <span>Dark Mode</span>
          </div>
          <Switch checked={isDarkMode} onCheckedChange={setIsDarkMode} />
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3 px-3 py-2 bg-zinc-50 rounded-xl">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-juno-green to-teal-500 flex items-center justify-center text-white text-sm font-medium">
            JS
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-zinc-900 truncate">
              Jamie Shea
            </p>
            <p className="text-xs text-zinc-500 truncate">Co-CEO</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
